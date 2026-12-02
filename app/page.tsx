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

function Industrial3DCore() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1}>
      <group ref={groupRef}>
        <Box args={[1.6, 0.3, 1.6]}>
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </Box>
        <Box args={[0.9, 0.35, 0.9]}>
          <meshStandardMaterial color="#06b6d4" metalness={0.8} roughness={0.1} />
        </Box>
        <Torus args={[1.7, 0.08, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
        </Torus>
        <Cylinder args={[0.05, 0.05, 2.2]} position={[0.4, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#eab308" metalness={1} roughness={0.1} />
        </Cylinder>
        <Cylinder args={[0.05, 0.05, 2.2]} position={[-0.4, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#eab308" metalness={1} roughness={0.1} />
        </Cylinder>
      </group>
    </Float>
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

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans">
      <div className="bg-slate-900 border-b border-slate-800 text-xs py-2 px-4 text-slate-400 flex justify-between items-center">
        <span className="flex items-center gap-1.5 text-cyan-400">
          <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted & DDoS Protected Store
        </span>
        <span className="hidden sm:inline">Nationwide Express Industrial Delivery</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-cyan-500 p-2 rounded-lg text-slate-950">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wider text-white">
                ELECTRO<span className="text-cyan-400">CORE</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-amber-400">Industrial & Hardware</p>
            </div>
          </div>

          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search SKU, microcontrollers, tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg transition"
          >
            <ShoppingCart className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-semibold">Cart</span>
            {totalItems > 0 && (
              <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <section className="relative border-b border-slate-800 bg-gradient-to-b from-slate-900/50 to-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full">
              <Zap className="w-3.5 h-3.5" /> NEXT-GEN INDUSTRIAL SUPPLY HUB
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Precision <span className="text-cyan-400">Electronics</span> & Heavy-Duty{" "}
              <span className="text-amber-400">Hardware</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl">
              Industrial microcontrollers, power modules, and heavy-duty engineering tools delivered fast.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#catalog"
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg transition"
              >
                Explore Catalog
              </a>
              <a
                href="#bulk"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-6 py-3 rounded-lg transition"
              >
                Request B2B Quote
              </a>
            </div>
          </div>

          <div className="h-[320px] sm:h-[400px] w-full bg-slate-900/40 rounded-2xl border border-slate-800 relative overflow-hidden">
            <span className="absolute top-3 left-3 z-10 text-[11px] text-slate-400 bg-slate-950/70 px-2.5 py-1 rounded border border-slate-800">
              Interactive 3D Core (Drag to Rotate)
            </span>
            <Canvas camera={{ position: [0, 1.5, 4.2], fov: 45 }}>
              <ambientLight intensity={0.7} />
              <directionalLight position={[5, 5, 5]} intensity={1.5} color="#06b6d4" />
              <pointLight position={[-5, -5, -5]} intensity={1} color="#f59e0b" />
              <Industrial3DCore />
              <OrbitControls enableZoom={false} />
