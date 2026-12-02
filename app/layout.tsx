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
      <head>
        <script src="https://tailwindcss.com"></script>
      </head>
      <body className="antialiased bg-[#0B0F19] text-slate-100">
        {children}
      </body>
    </html>
  );
}
