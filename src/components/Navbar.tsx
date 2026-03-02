"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Desktop & Mobile Header Bar */}
            <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-4 flex justify-between items-center pointer-events-auto bg-black/50 backdrop-blur-xl border-b border-white/10 text-white">
                <Link href="/" className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.2em] uppercase cursor-pointer">
                    Beauty by Chloe
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-10 font-outfit text-xs md:text-sm uppercase tracking-widest flex-1 justify-center">
                    <Link href="/services" className="hover:text-amber-200 transition-colors">Services</Link>
                    <Link href="/about" className="hover:text-amber-200 transition-colors">About</Link>
                    <Link href="/gallery" className="hover:text-amber-200 transition-colors">Gallery</Link>
                    <Link href="/contact" className="hover:text-amber-200 transition-colors">Contact</Link>
                </div>

                {/* Desktop Button */}
                <button className="hidden md:block px-6 py-2 border border-white/30 rounded-full font-outfit uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                    Book Now
                </button>

                {/* Mobile Hamburger Icon */}
                <button
                    className="md:hidden text-white hover:text-amber-200 transition-colors p-2"
                    onClick={() => setIsOpen(true)}
                >
                    <Menu size={28} strokeWidth={1.5} />
                </button>
            </nav>

            {/* Mobile Fullscreen Menu Overlay */}
            <div
                className={`fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <button
                    className="absolute top-6 right-6 text-white hover:text-amber-200 transition-colors p-4"
                    onClick={() => setIsOpen(false)}
                >
                    <X size={32} strokeWidth={1.5} />
                </button>

                <div className="flex flex-col gap-10 text-center font-cinzel text-3xl tracking-[0.1em] text-white">
                    <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-amber-200 transition-colors drop-shadow-lg">Home</Link>
                    <Link href="/services" onClick={() => setIsOpen(false)} className="hover:text-amber-200 transition-colors drop-shadow-lg">Services</Link>
                    <Link href="/about" onClick={() => setIsOpen(false)} className="hover:text-amber-200 transition-colors drop-shadow-lg">About</Link>
                    <Link href="/gallery" onClick={() => setIsOpen(false)} className="hover:text-amber-200 transition-colors drop-shadow-lg">Gallery</Link>
                    <Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-amber-200 transition-colors drop-shadow-lg">Contact</Link>
                </div>

                <button className="mt-16 px-10 py-4 bg-amber-50 rounded-full font-outfit uppercase tracking-widest text-sm text-black font-semibold hover:bg-amber-100 transition-colors shadow-[0_0_20px_rgba(253,230,138,0.3)]"
                    onClick={() => setIsOpen(false)}>
                    Book Your VIP Status
                </button>
            </div>
        </>
    );
}
