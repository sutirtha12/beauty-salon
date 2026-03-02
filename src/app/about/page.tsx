import Navbar from "@/components/Navbar";
import React from "react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 flex flex-col items-center">
            <Navbar />
            <div className="max-w-4xl text-center">
                <h1 className="font-cinzel text-5xl md:text-7xl mb-12 text-amber-50 drop-shadow-xl">
                    The Story of Chloe
                </h1>
                <div className="flex justify-center mb-12">
                    <div className="w-24 h-1 bg-amber-200/50 rounded-full" />
                </div>
                <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed mb-8">
                    Founded in 2012 by master aesthetician Chloe Vane, Beauty by Chloe began with a simple philosophy: true beauty comes from profound relaxation.
                </p>
                <p className="text-base md:text-lg font-light text-gray-400 leading-relaxed mb-16">
                    What started as a single boutique spa suite has grown into a sanctuary covering over 4,000 square feet of curated tranquility. Every aesthetic decision, from our custom ambient lighting down to our signature botanical scents, is designed to extract you from the chaos of modern life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-center border-t border-white/10 pt-16">
                    <div>
                        <div className="font-cinzel text-5xl text-amber-100 mb-2">10+</div>
                        <div className="font-outfit uppercase tracking-[0.2em] text-xs text-amber-50/70">Years of Luxury</div>
                    </div>
                    <div>
                        <div className="font-cinzel text-5xl text-amber-100 mb-2">5k+</div>
                        <div className="font-outfit uppercase tracking-[0.2em] text-xs text-amber-50/70">Radiant Clients</div>
                    </div>
                    <div>
                        <div className="font-cinzel text-5xl text-amber-100 mb-2">30</div>
                        <div className="font-outfit uppercase tracking-[0.2em] text-xs text-amber-50/70">Master Stylists</div>
                    </div>
                </div>
            </div>
        </main>
    );
}
