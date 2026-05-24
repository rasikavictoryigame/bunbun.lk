"use client";

import { X } from "lucide-react";

export default function MobileDrawer({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60">
      <div className="ml-auto h-full w-[80%] bg-[#E50914] p-6 text-white">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-black italic">
            bunbun.lk
          </h2>

          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        <div className="grid gap-4">
          <a href="#">Home</a>
          <a href="#menu">Menu</a>
          <a href="#booking">Booking</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </div>
  );
}