"use client";

import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import MobileDrawer from "./MobileDrawer";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#E50914] text-white shadow-lg">
        <div className="border-b border-white/10">
          <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
            <p className="text-sm font-bold">
              Select Branch: Wellawatte
            </p>

            <a
              href="tel:+94771234567"
              className="flex items-center gap-2 text-sm font-bold"
            >
              <Phone size={15} />
              077 123 4567
            </a>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <h1 className="text-3xl font-black italic">
            bunbun<span className="text-yellow-400">.lk</span>
          </h1>

          <nav className="hidden gap-8 md:flex">
            <a href="#">Home</a>
            <a href="#menu">Menu</a>
            <a href="#booking">Booking</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full bg-yellow-400 px-5 py-3 font-bold text-black md:block">
              Order Online
            </button>

            <button
              onClick={() => setOpen(true)}
              className="md:hidden"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={open} setOpen={setOpen} />
    </>
  );
}