"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Box, Torus, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import {
  ShoppingCart,
  Search,
  ShieldCheck,
  Cpu,
  Wrench,
  Zap,
  X,
  Plus,
  Minus,
  CheckCircle2,
  Lock,
  Truck,
  PhoneCall
} from "lucide-react";

const h = React.createElement;

function Industrial3DCore() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return h(
    Float,
    { speed: 2, rotationIntensity: 0.6, floatIntensity: 1 },
    h(
      "group",
      { ref: groupRef },
      h(Box, { args: [1.6, 0.3, 1.6] }, h("meshStandardMaterial", { color: "#0f172a", metalness: 0.9, roughness: 0.2 })),
      h(Box, { args: [0.9, 0.35, 0.9] }, h("meshStandardMaterial", { color: "#06b6d4", metalness: 0.8, roughness: 0.1 })),
      h(Torus, { args: [1.7, 0.08, 16, 64], rotation: [Math.PI / 2, 0, 0] }, h("meshStandardMaterial", { color: "#f59e0b", metalness: 0.95, roughness: 0.15 })),
      h(Cylinder, { args: [0.05, 0.05, 2.2], position: [0.4, 0, 0], rotation: [Math.PI / 2, 0, 0] }, h("meshStandardMaterial", { color: "#eab308", metalness: 1, roughness: 0.1 })),
      h(Cylinder, { args: [0.05, 0.05, 2.2], position: [-0.4, 0, 0], rotation: [Math.PI / 2, 0, 0] }, h("meshStandardMaterial", { color: "#eab308", metalness: 1, roughness: 0.1 }))
    )
  );
}

interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: string;
  spec: string;
}

const PRODUCTS: Product[] = [
  { id: 1, sku: "EC-MCU-01", name: "ESP32-S3 Dual-Core WiFi Module", category: "Electronics", price: 850, stock: "In Stock", spec: "240MHz | 8MB PSRAM" },
  { id: 2, sku: "EC-PWR-02", name: "MeanWell 24V 10A Industrial SMPS", category: "Electronics", price: 2450, stock: "In Stock", spec: "240W | Overload Protected" },
  { id: 3, sku: "HW-TLS-03", name: "Brushless Impact Drill 21V", category: "Power Tools", price: 5800, stock: "In Stock", spec: "65Nm Torque | Dual Battery" },
  { id: 4, sku: "HW-FST-04", name: "SS-304 Hex Bolt & Nut Kit (250pcs)", category: "Hardware", price: 1350, stock: "In Stock", spec: "M4-M10 | Rust-Proof Steel" },
  { id: 5, sku: "EC-SNS-05", name: "Ultrasonic Distance Sensor IP67", category: "Electronics", price: 1120, stock: "Low Stock", spec: "Waterproof | 3cm - 450cm" },
  { id: 6, sku: "HW-SLD-06", name: "Digital Soldering Station 60W", category: "Power Tools", price: 3200, stock: "In Stock", spec: "180C - 480C | ESD Safe" },
  { id: 7, sku: "EC-RLY-07", name: "8-Channel Relay Board 12V", category: "Electronics", price: 690, stock: "In Stock", spec: "10A 250VAC | Optocoupler" },
  { id: 8, sku: "HW-BRG-08", name: "Linear Guide Rail & Block HGR20", category: "Hardware", price: 1950, stock: "In Stock", spec: "500mm | Hardened Steel" }
];

export default function ElectronicsStore() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", payment: "COD" });

  const sanitize = (str: string) => str.replace(/[<>/{}$]/g, "").trim();

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.product.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitize(customer.name);
    const cleanPhone = sanitize(customer.phone);
    const cleanAddress = sanitize(customer.address);

    if (cleanName.length < 2 || cleanPhone.length < 10 || cleanAddress.length < 5) {
      alert("Please enter valid delivery details.");
      return;
    }

    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => {
      setOrderSuccess(false);
      setIsCartOpen(false);
      setCustomer({ name: "", phone: "", address: "", payment: "COD" });
    }, 3500);
  };

  return h(
    "div",
    { className: "min-h-screen bg-[#0B0F19] text-slate-100 font-sans" },
    h(
      "div",
      { className: "bg-slate-900 border-b border-slate-800 text-xs py-2 px-4 text-slate-400 flex justify-between items-center" },
      h(
        "span",
        { className: "flex items-center gap-1.5 text-cyan-400" },
        h(Lock, { className: "w-3.5 h-3.5" }),
        " 256-Bit SSL Encrypted & DDoS Protected Store"
      ),
      h("span", { className: "hidden sm:inline" }, "Nationwide Express Industrial Delivery")
    ),
    h(
      "header",
      { className: "sticky top-0 z-40 bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4" },
        h(
          "div",
          { className: "flex items-center gap-2" },
          h("div", { className: "bg-cyan-500 p-2 rounded-lg text-slate-950" }, h(Cpu, { className: "w-6 h-6" })),
          h(
            "div",
            null,
            h("h1", { className: "text-xl font-bold tracking-wider text-white" }, "ELECTRO", h("span", { className: "text-cyan-400" }, "CORE")),
            h("p", { className: "text-[10px] uppercase tracking-widest text-amber-400" }, "Industrial & Hardware")
          )
        ),
        h(
          "div",
          { className: "relative flex-1 max-w-md" },
          h(Search, { className: "w-4 h-4 absolute left-3.5 top-3 text-slate-400" }),
          h("input", {
            type: "text",
            placeholder: "Search SKU, microcontrollers, tools...",
            value: searchQuery,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value),
            className: "w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500"
          })
        ),
        h(
          "button",
          {
            onClick: () => setIsCartOpen(true),
            className: "relative flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg transition"
          },
          h(ShoppingCart, { className: "w-5 h-5 text-cyan-400" }),
          h("span", { className: "text-sm font-semibold" }, "Cart"),
          totalItems > 0 && h("span", { className: "bg-amber-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded-full" }, totalItems)
        )
      )
    ),
    h(
      "section",
      { className: "relative border-b border-slate-800 bg-gradient-to-b from-slate-900/50 to-[#0B0F19]" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-8 items-center" },
        h(
          "div",
          { className: "space-y-6" },
          h(
            "div",
            { className: "inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full" },
            h(Zap, { className: "w-3.5 h-3.5" }),
            " NEXT-GEN INDUSTRIAL SUPPLY HUB"
          ),
          h(
            "h2",
            { className: "text-4xl sm:text-5xl font-extrabold leading-tight" },
            "Precision ",
            h("span", { className: "text-cyan-400" }, "Electronics"),
            " & Heavy-Duty ",
            h("span", { className: "text-amber-400" }, "Hardware")
          ),
          h("p", { className: "text-slate-400 text-base sm:text-lg max-w-xl" }, "Industrial microcontrollers, power modules, and heavy-duty engineering tools delivered fast."),
          h(
            "div",
            { className: "flex flex-wrap gap-4" },
            h("a", { href: "#catalog", className: "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg transition" }, "Explore Catalog"),
            h("a", { href: "#bulk", className: "bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-6 py-3 rounded-lg transition" }, "Request B2B Quote")
          )
        ),
        h(
          "div",
          { className: "h-[320px] sm:h-[400px] w-full bg-slate-900/40 rounded-2xl border border-slate-800 relative overflow-hidden" },
          h("span", { className: "absolute top-3 left-3 z-10 text-[11px] text-slate-400 bg-slate-950/70 px-2.5 py-1 rounded border border-slate-800" }, "Interactive 3D Core (Drag to Rotate)"),
          h(
            Canvas,
            { camera: { position: [0, 1.5, 4.2], fov: 45 } },
            h("ambientLight", { intensity: 0.7 }),
          h("directionalLight", { position:[5,5,5], intensity: 1.5, color: "#06b6d4" }),
            h("pointLight", { position: [-5, -5, -5], intensity: 1, color: "#f59e0b" }),
            h(Industrial3DCore),
            h(OrbitControls, { enableZoom: false })
          )
        )
      )
    ),
    h(
      "main",
      { id: "catalog", className: "max-w-7xl mx-auto px-4 py-14" },
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-4 mb-8" },
        h("h3", { className: "text-2xl font-bold flex items-center gap-2" }, h(Wrench, { className: "w-6 h-6 text-amber-400" }), " Industrial Inventory"),
        h(
          "div",
          { className: "flex flex-wrap gap-2" },
          ["All", "Electronics", "Hardware", "Power Tools"].map((cat) =>
            h(
              "button",
              {
                key: cat,
                onClick: () => setSelectedCategory(cat),
                className:
                  selectedCategory === cat
                    ? "px-4 py-1.5 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 transition"
                    : "px-4 py-1.5 rounded-lg text-sm font-medium bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 transition"
              },
              cat
            )
          )
        )
      ),
      h(
        "div",
        { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6" },
        filteredProducts.map((product) =>
          h(
            "div",
            { key: product.id, className: "bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-5 flex flex-col justify-between transition group" },
            h(
              "div",
              null,
              h(
                "div",
                { className: "flex justify-between items-center text-xs mb-3" },
                h("span", { className: "font-mono text-slate-400" }, product.sku),
                h(
                  "span",
                  {
                    className:
                      product.stock === "In Stock"
                        ? "px-2 py-0.5 rounded font-semibold bg-emerald-500/10 text-emerald-400"
                        : "px-2 py-0.5 rounded font-semibold bg-amber-500/10 text-amber-400"
                  },
                  product.stock
                )
              ),
              h("span", { className: "text-xs text-cyan-400 font-semibold" }, product.category),
              h("h4", { className: "text-base font-bold text-white mt-1 group-hover:text-cyan-300 transition" }, product.name),
              h("p", { className: "text-xs text-slate-400 mt-2 bg-slate-950/60 p-2 rounded border border-slate-800/80" }, product.spec)
            ),
            h(
              "div",
              { className: "mt-5 pt-4 border-t border-slate-800 flex items-center justify-between" },
              h("span", { className: "text-lg font-extrabold text-amber-400" }, "৳ ", product.price),
              h(
                "button",
                {
                  onClick: () => addToCart(product),
                  className: "bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold px-3.5 py-2 rounded-lg transition"
                },
                "+ Add to Cart"
              )
            )
          )
        )
      )
    ),
    h(
      "section",
      { id: "bulk", className: "max-w-7xl mx-auto px-4 pb-16" },
      h(
        "div",
        { className: "bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6" },
        h(
          "div",
          null,
          h("h3", { className: "text-2xl font-bold text-white" }, "Factory & Bulk Wholesale Orders"),
          h("p", { className: "text-slate-300 text-sm mt-1" }, "Need bulk electronic components or custom hardware kits? Contact our engineering desk.")
        ),
        h(
          "a",
          { href: "tel:+8801700000000", className: "flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-lg whitespace-nowrap transition" },
          h(PhoneCall, { className: "w-4 h-4" }),
          " Call Wholesale Desk"
        )
      )
    ),
    h(
      "footer",
      { className: "bg-slate-950 border-t border-slate-800 py-8 px-4 text-xs text-slate-400" },
      h(
        "div",
        { className: "max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4" },
        h("p", null, "© ", new Date().getFullYear(), " ElectroCore Industrial Ltd. All Rights Reserved."),
        h(
          "div",
          { className: "flex items-center gap-4" },
          h("span", { className: "flex items-center gap-1 text-emerald-400" }, h(ShieldCheck, { className: "w-4 h-4" }), " Verified Hardware"),
          h("span", { className: "flex items-center gap-1 text-cyan-400" }, h(Truck, { className: "w-4 h-4" }), " Fast Delivery")
        )
      )
    ),
    isCartOpen &&
      h(
        "div",
        { className: "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end" },
        h(
          "div",
          { className: "w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between p-6 overflow-y-auto" },
          h(
            "div",
            null,
            h(
              "div",
              { className: "flex items-center justify-between border-b border-slate-800 pb-4" },
              h("h3", { className: "text-lg font-bold flex items-center gap-2" }, h(ShoppingCart, { className: "w-5 h-5 text-cyan-400" }), " Secure Checkout"),
              h("button", { onClick: () => setIsCartOpen(false), className: "text-slate-400 hover:text-white" }, h(X, { className: "w-6 h-6" }))
            ),
            orderSuccess
              ? h(
                  "div",
                  { className: "py-16 text-center space-y-3" },
                  h(CheckCircle2, { className: "w-16 h-16 text-emerald-400 mx-auto" }),
                  h("h4", { className: "text-xl font-bold text-white" }, "Order Confirmed!"),
                  h("p", { className: "text-sm text-slate-400" }, "Your order has been encrypted and dispatched to our warehouse team.")
                )
              : cart.length === 0
              ? h("p", { className: "text-center text-slate-400 py-12 text-sm" }, "Your industrial cart is empty.")
              : h(
                  React.Fragment,
                  null,
                  h(
                    "div",
                    { className: "space-y-3 my-4 max-h-60 overflow-y-auto pr-1" },
                    cart.map(({ product, qty }) =>
                      h(
                        "div",
                        { key: product.id, className: "flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800" },
                        h(
                          "div",
                          null,
                          h("p", { className: "text-sm font-semibold text-white" }, product.name),
                          h("p", { className: "text-xs text-amber-400" }, "৳ ", product.price * qty)
                        ),
                        h(
                          "div",
                          { className: "flex items-center gap-2" },
                          h("button", { onClick: () => updateQty(product.id, -1), className: "p-1 bg-slate-800 rounded hover:bg-slate-700" }, h(Minus, { className: "w-3 h-3" })),
                          h("span", { className: "text-sm font-bold w-5 text-center" }, qty),
                          h("button", { onClick: () => updateQty(product.id, 1), className: "p-1 bg-slate-800 rounded hover:bg-slate-700" }, h(Plus, { className: "w-3 h-3" }))
                        )
                      )
                    )
                  ),
                  h(
                    "div",
                    { className: "border-t border-slate-800 pt-3 mb-4 flex justify-between font-bold text-base" },
                    h("span", null, "Total Payable:"),
                    h("span", { className: "text-cyan-400" }, "৳ ", totalAmount)
                  ),
                  h(
                    "form",
                    { onSubmit: handleCheckout, className: "space-y-3" },
                    h("input", {
                      type: "text",
                      required: true,
                      placeholder: "Full Name / Company Name",
                      value: customer.name,
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setCustomer({ ...customer, name: e.target.value }),
                      className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                    }),
                    h("input", {
                      type: "tel",
                      required: true,
                      placeholder: "Phone Number (01XXXXXXXXX)",
                      value: customer.phone,
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setCustomer({ ...customer, phone: e.target.value }),
                      className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                    }),
                    h("textarea", {
                      required: true,
                      rows: 2,
                      placeholder: "Full Delivery Address",
                      value: customer.address,
                      onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setCustomer({ ...customer, address: e.target.value }),
                      className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                    }),
                    h(
                      "select",
                      {
                        value: customer.payment,
                        onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setCustomer({ ...customer, payment: e.target.value }),
                        className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                      },
                      h("option", { value: "COD" }, "Cash on Delivery (COD)"),
                      h("option", { value: "bKash" }, "bKash Merchant Payment"),
                      h("option", { value: "Nagad" }, "Nagad Payment")
                    ),
                    h(
                      "button",
                      { type: "submit", className: "w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2.5 rounded-lg transition flex items-center justify-center gap-2" },
                      h(Lock, { className: "w-4 h-4" }),
                      " Place Encrypted Order"
                    )
                  )
                )
          )
        )
      )
  );
}

