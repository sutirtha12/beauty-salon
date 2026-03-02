import Navbar from "@/components/Navbar";
import React from "react";

export default function GalleryPage() {
    const dummyImages = [
        "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=800&auto=format&fit=crop", // Reception
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop", // Massage Room
        "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop", // Spa Elements
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop", // Lounge
        "https://images.unsplash.com/photo-1560944527-a4a429848866?q=80&w=800&auto=format&fit=crop", // Skin Care
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop"  // Essential Oils
    ];

    return (
        <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 flex flex-col items-center">
            <Navbar />
            <div className="w-full max-w-7xl">
                <h1 className="font-cinzel text-5xl md:text-7xl mb-12 text-center text-amber-50 drop-shadow-xl">
                    Visual Sanctuary
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                    {dummyImages.map((src, index) => (
                        <div key={index} className="aspect-[4/5] relative overflow-hidden rounded-2xl group cursor-pointer border border-white/5">
                            <img
                                src={src}
                                alt={`Gallery ${index}`}
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
