// All website text and links live here (source: company profile 2026).
import type { StaticImageData } from "next/image";
import cylinder from "@/assets/cylinder.webp";
import cylinders from "@/assets/cylinders.webp";
import flame from "@/assets/flame.webp";
import mohsin from "@/assets/mohsin.webp";
import plant from "@/assets/plant.webp";
import range from "@/assets/range.webp";
import rizwan from "@/assets/rizwan.webp";
import tank from "@/assets/tank.webp";
import tankSide from "@/assets/tank-side.webp";
import yard from "@/assets/yard.webp";
import type { InfoItem } from "@/types";

export const nav = [["Home", "/"], ["About Us", "/about"], ["Our Plant", "/plant"], ["Services", "/services"], ["Distributors", "/distributors"], ["Safety", "/safety"]] as const;

export const company = {
  name: "7-Star Petroleum (Private) Limited",
  address: "Plot 8-16C, Small Industrial Estate, Bhimber, AJK, Pakistan",
  mobile: "+92 341 3200007",
  office: "+92 5828 443007",
  group: "32-F/3, Part III, Main Kotli Road, Mirpur, AJK",
  groupPhone: "+92 300 2748007",
  email: "info@sevenstar.com.pk",
};

export const leaders: InfoItem[] = [
  { title: "Engr. Muhammad Rizwan", badge: "Founder and CEO", image: rizwan, text: "Engr. Rizwan also leads Seven Star Group. His work spans LPG distribution, public infrastructure and real estate development." },
  { title: "Ch. Mohsin Anwar", badge: "Director", image: mohsin, text: "A director and co-owner of Seven Star Group. The group’s energy businesses include 7-Star Petroleum in Bhimber." },
];

export const story: InfoItem[] = [
  { badge: "2016", title: "How we began", image: cylinders, text: "7-Star Petroleum was registered in Mirpur, AJK, on 12 November 2016. Our first ten distributors served Bhimber, still home to our storage and filling plant." },
  { badge: "Seven Star Group", title: "Our place in the group", image: tank, text: "Based in Mirpur, the group has worked in construction for more than 25 years and delivered over 400 government projects, including roads, bridges and public buildings." },
];

export const why: InfoItem[] = [
  { badge: "01", title: "Supply planning", text: "We use demand forecasts to plan purchases. Local suppliers and import options help us respond to changes in demand." },
  { badge: "02", title: "Local storage", text: "Our Bhimber plant keeps a reserve of LPG near the markets it serves, so we can fill cylinders between tanker deliveries." },
  { badge: "03", title: "A local point of contact", text: "Your distributor can check availability, quote the current price and explain how to exchange an empty cylinder." },
];

export const plantCards: InfoItem[] = [
  { badge: "50 metric tonnes", title: "Bulk storage", image: tankSide, text: "Our registered office and filling plant share a site in Bhimber’s Small Industrial Estate." },
  { badge: "Filling", title: "Covered filling area", image: plant, text: "The white storage tank connects to the covered filling area." },
  { badge: "Transport", title: "In and out", image: yard, text: "Tankers bring in LPG, while smaller vehicles carry cylinders to local distributors." },
];

export const steps: InfoItem[] = [
  { badge: "01", title: "Forecast demand", text: "We estimate how much LPG customers will need and plan purchases and transport." },
  { badge: "02", title: "Source the fuel", text: "We buy from suppliers in Pakistan and arrange imports when local purchases fall short." },
  { badge: "03", title: "Store and fill", text: "The Bhimber team receives LPG in bulk and transfers it into our green cylinders." },
  { badge: "04", title: "Supply distributors", text: "Local distributors manage stocks and help customers arrange repeat orders." },
];

export const services: InfoItem[] = [
  { badge: "Homes", title: "Household supply", image: range, text: "Ask your nearest distributor for the right cylinder for your cooker, the current price, and where to exchange an empty one." },
  { badge: "Businesses", title: "Commercial supply", image: flame, text: "For restaurants, cafés and hotels: tell us your location, busiest days and weekly cylinder use, and we can discuss a supply schedule." },
  { badge: "LPG", title: "Our cylinders", image: cylinder, contain: true, text: "LPG is stored as a liquid under pressure and burns as vapour, which suits kitchens without piped gas." },
];

export const safety: InfoItem[] = [
  { badge: "Buying", title: "Buy from an authorised distributor", text: "Ask for the right cylinder and regulator. Never transfer LPG between cylinders. Do not use a damaged cylinder." },
  { badge: "Using", title: "Store and use safely", text: "Keep the cylinder upright, secure and ventilated, away from heat and flames. Use an approved hose and turn off the gas after use." },
  { badge: "Empty", title: "When a cylinder is empty", text: "Close the valve and keep it upright, even if it seems empty. Arrange a return or exchange." },
];

export const records = [
  { date: "Register of 15 December 2026", title: "LPG marketing licence", url: "https://ogra.org.pk/download/15090#page=11", text: "OGRA lists 7 Star Petroleum under the Seven Star LPG brand, with Muhammad Rizwan as chief executive. Valid until 11 September 2032." },
  { date: "March 2024 report", title: "Bhimber plant safety status", url: "https://ogra.org.pk/download/10044#page=12", text: "OGRA’s safe operations report gives the plant a status of “Conformed” and records 50 metric tonnes of storage." },
  { date: "Register of 15 December 2026", title: "Authorised distributors", url: "https://ogra.org.pk/download/12667#page=76", text: "OGRA marks all 24 listed distributors as meeting its minimum safety and operational requirements in this edition." },
];

export const areas = ["Bhimber", "Samahni", "Barnala", "Chakswari", "Dadyal", "Islamgarh", "Kotla", "Charyawala"];
export const heroImage: StaticImageData = plant;
export const tankImage: StaticImageData = tank;
