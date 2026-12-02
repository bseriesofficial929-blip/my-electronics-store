import React from "react";
import "./globals.css";

export const metadata = {
  title: "ElectroCore Industrial | Electronics & Hardware Store",
  description: "Next-Gen 3D Industrial Electronics, Microcontrollers & Hardware Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return React.createElement(
    "html",
    { lang: "en" },
    React.createElement(
      "head",
      null,
      React.createElement("script", { src: "https://tailwindcss.com" })
    ),
    React.createElement(
      "body",
      { className: "antialiased bg-[#0B0F19] text-slate-100" },
      children
    )
  );
}
