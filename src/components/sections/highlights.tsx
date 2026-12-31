

export function Highlights() {
  return (
    <ul className="grid grid-cols-2 gap-px border-y bg-border text-center text-sm font-bold md:grid-cols-4">
          {["Lahore, Pakistan", "Sharaqpur Workshop", "Reliable Supply Network", "Safety & HSSE Compliant"].map((t, i) => (
            <li key={t} className={`px-2 py-4 ${i % 3 === 0 ? "bg-primary text-black" : "bg-card text-primary"}`}>{t}</li>
          ))}
        </ul>
  );
}
