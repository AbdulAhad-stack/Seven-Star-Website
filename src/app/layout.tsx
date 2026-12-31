import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sooper Spark (Pvt) Ltd. | Cylinder Factory & LPG Solutions",
  description: "LPG cylinder manufacturing, testing and gas supply in Lahore and Sharaqpur, Pakistan.",
};
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
