import * as THREE from "three";

export type Part = "valve" | "collar" | "body" | "foot";
export type Viewer = { select: (p: Part) => void; dispose: () => void };

export function createViewer(canvas: HTMLCanvasElement): Viewer {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 1.1, 9);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xfff2cc, 0x2a2110, 2.5));
  const sun = new THREE.DirectionalLight(0xffe7a8, 3);
  sun.position.set(3, 4, 5);
  scene.add(sun);
  const model = new THREE.Group();
  scene.add(model);

  const paint = () => new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.3, metalness: 0.45, side: THREE.DoubleSide });
  const parts: Record<Part, THREE.MeshStandardMaterial> = {
    body: paint(), collar: paint(), foot: paint(),
    valve: new THREE.MeshStandardMaterial({ color: "#d4af37", roughness: 0.3, metalness: 0.75 }),
  };
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, y, z);
    model.add(m);
    return m;
  };

  const profile = [[0,-1.62],[.55,-1.6],[.9,-1.5],[1.08,-1.32],[1.12,-1.1],[1.12,.75],[1.08,1],[.92,1.22],[.65,1.38],[.3,1.46],[0,1.48]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  add(new THREE.LatheGeometry(profile, 48), parts.body);
  [-0.45, 0.72].forEach((y) => (add(new THREE.TorusGeometry(1.125, 0.022, 8, 48), parts.body, y).rotation.x = Math.PI / 2));
  [Math.PI / 2, Math.PI * 1.5].forEach((mid) => {
    add(new THREE.CylinderGeometry(0.68, 0.68, 0.8, 24, 1, true, mid - 1, 2), parts.collar, 1.74);
    add(new THREE.TorusGeometry(0.68, 0.05, 8, 24, 2), parts.collar, 2.14).rotation.set(Math.PI / 2, 0, Math.PI / 2 - (mid + 1));
  });
  add(new THREE.CylinderGeometry(0.14, 0.18, 0.5, 16), parts.valve, 1.68);
  add(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 16), parts.valve, 1.72, 0.18).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 8), parts.valve, 1.98);
  add(new THREE.TorusGeometry(0.2, 0.045, 8, 24), parts.valve, 2.07).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.9, 0.94, 0.42, 48, 1, true), parts.foot, -1.72);
  add(new THREE.TorusGeometry(0.94, 0.05, 8, 48), parts.foot, -1.93).rotation.x = Math.PI / 2;

  const label = document.createElement("canvas");
  label.width = 1024;
  label.height = 160;
  const c = label.getContext("2d")!;
  c.fillStyle = "#e8bf4a";
  c.font = 'bold 118px "Arial Narrow", Arial, sans-serif';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("SOOPERSPARK", 512, 84, 990);
  const map = new THREE.CanvasTexture(label);
  map.colorSpace = THREE.SRGBColorSpace;
  // unlit so the gold lettering stays bright from every angle
  add(new THREE.CylinderGeometry(1.128, 1.128, 0.4, 48, 1, true, -1.05, 2.1), new THREE.MeshBasicMaterial({ map, transparent: true }), 0.3);

  const views: Record<Part, [number, number]> = { valve: [0, 0.35], collar: [0.7, 0.3], body: [0, 0], foot: [0.3, -0.3] };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ry = -0.2, rx = 0, touched = 0;
  let target: [number, number] | null = null;
  let drag: [number, number] | null = null;

  const down = (e: PointerEvent) => { drag = [e.clientX, e.clientY]; target = null; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    ry += (e.clientX - drag[0]) * 0.01;
    rx = Math.max(-0.5, Math.min(0.6, rx + (e.clientY - drag[1]) * 0.005));
    drag = [e.clientX, e.clientY];
  };
  const up = () => { drag = null; touched = performance.now(); };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.85 ? (9 * 0.85) / (w / h) : 9;
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas);
  const frame = () => {
    if (target) { ry += (target[1] - ry) * 0.08; rx += (target[0] - rx) * 0.08; }
    else if (!drag && !still && performance.now() - touched > 2000) ry += 0.006;
    model.rotation.set(rx, ry, 0);
    renderer.render(scene, camera);
  };
  // the render loop stops completely while the model is off screen
  const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
  io.observe(canvas);

  return {
    select(key) {
      (Object.keys(parts) as Part[]).forEach((k) => parts[k].emissive.set(k === key ? "#5c4708" : "#000000"));
      const [y, x] = views[key];
      target = [x, y + Math.round((ry - y) / (Math.PI * 2)) * Math.PI * 2];
    },
    dispose() {
      renderer.setAnimationLoop(null);
      resize.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      renderer.dispose();
    },
  };
}
