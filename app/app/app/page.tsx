import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ElectroCore Industrial | Electronics & Hardware Store",
  description: "Next-Gen 3D Industrial Electronics, Microcontrollers & Hardware Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
