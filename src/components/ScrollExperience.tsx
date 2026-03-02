"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const images = [
    "/media/1.png",
    "/media/2.png",
    "/media/3.png",
    "/media/4.png",
    "/media/5.png",
    "/media/6.png",
    "/media/8.png",
];

const scenes = [
    {
        title: "Beauty by Chloe",
        subtitle: "A Sanctuary of Luxury & Wellness",
    },
    {
        title: "The Reception",
        subtitle: "Step into tranquility. We're here to pamper you.",
    },
    {
        title: "The Lounge",
        subtitle: "Relax and prepare for an unforgettable experience.",
    },
    {
        service: "Signature Spa",
        desc: "Rejuvenate your skin with our deeply hydrating and cleansing premium spa.",
        price: "$120",
        time: "60 Min",
        button: "Book Spa",
    },
    {
        service: "Deep Tissue Massage",
        desc: "Release tension and soothe your muscles in a serene, calm atmosphere.",
        price: "$95",
        time: "45 Min",
        button: "Book Massage",
    },
    {
        service: "Luxury Tanning",
        desc: "Achieve the perfect sun-kissed glow effortlessly.",
        price: "$50",
        time: "30 Min",
        button: "Book Tanning",
    },
    {
        title: "Your Journey Awaits",
        subtitle: "Book your complete salon day today.",
        button: "View All Services",
    },
];

export default function ScrollExperience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const uiPanelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Create a master timeline tied to the pinned container's scroll
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=700%", // 100vh for each of the 7 scenes
                    scrub: 1, // Smooth scrub
                    pin: true,
                    anticipatePin: 1,
                },
            });

            // Initially hide all but the first image
            imagesRef.current.forEach((img, i) => {
                if (img) {
                    gsap.set(img, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 1.2 });
                }
            });

            // Build the timeline sequence
            for (let i = 0; i < images.length; i++) {
                // Create a label for each scene so timing is perfectly synced
                const sceneLabel = `scene${i}`;
                tl.addLabel(sceneLabel, i); // Add label at timeline absolute time (0, 1, 2...)

                // UI Panel Animation
                if (uiPanelsRef.current[i]) {
                    gsap.set(uiPanelsRef.current[i], { opacity: 0, y: 50 });
                    // Fade in UI panel
                    tl.to(
                        uiPanelsRef.current[i],
                        { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
                        sceneLabel + "+=0.1"
                    );
                    // Fade out UI panel before the next scene starts (unless it's the last scene)
                    if (i !== images.length - 1) {
                        tl.to(
                            uiPanelsRef.current[i],
                            { opacity: 0, y: -50, duration: 0.2, ease: "power2.in" },
                            sceneLabel + "+=0.8"
                        );
                    }
                }

                // Image Transition (skip for the first image entering, as it's already there)
                if (i > 0) {
                    const prevImg = imagesRef.current[i - 1];
                    const currImg = imagesRef.current[i];

                    // Zoom in and fade out the previous image
                    if (prevImg) {
                        tl.to(
                            prevImg,
                            { scale: 2.5, opacity: 0, duration: 0.5, ease: "power1.inOut" },
                            sceneLabel + "-=0.2" // Overlap slightly with previous scene ending
                        );
                    }

                    // Zoom in slightly and fade in the current image
                    if (currImg) {
                        tl.to(
                            currImg,
                            { scale: 1, opacity: 1, duration: 0.5, ease: "power1.inOut" },
                            sceneLabel + "-=0.2"
                        );
                    }
                }
            }
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black text-white">
            {/* Background Images Layer */}
            {images.map((src, idx) => (
                <img
                    key={src}
                    ref={(el) => {
                        imagesRef.current[idx] = el;
                    }}
                    src={src}
                    alt={`Scene ${idx + 1}`}
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none origin-center will-change-[transform,opacity]"
                />
            ))}

            {/* Dark Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 pointer-events-none" />

            {/* UI Panels Layered on Top */}
            <div className="absolute inset-0 pointer-events-none">
                {scenes.map((scene, idx) => (
                    <div
                        key={idx}
                        ref={(el) => {
                            uiPanelsRef.current[idx] = el;
                        }}
                        className="absolute inset-0 flex items-center justify-center p-6 sm:p-12 opacity-0"
                    >
                        {scene.service ? (
                            // Service pop-up card
                            <div className="pointer-events-auto bg-black/40 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl max-w-xl w-full text-center flex flex-col items-center">
                                <div className="w-12 h-1 bg-amber-200/50 mb-8 rounded-full" />
                                <h2 className="font-cinzel text-3xl md:text-5xl text-amber-50 mb-4 drop-shadow-lg">
                                    {scene.service}
                                </h2>
                                <p className="text-gray-300 md:text-lg font-light leading-relaxed mb-10 max-w-md">
                                    {scene.desc}
                                </p>
                                <div className="flex w-full justify-between items-center mb-10 text-amber-100/90 text-sm md:text-base border-t border-b border-white/10 py-4 px-6 gap-4">
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="uppercase tracking-widest text-[10px] md:text-xs opacity-60">Price</span>
                                        <span className="text-xl md:text-2xl font-medium font-cinzel">{scene.price}</span>
                                    </div>
                                    <div className="w-[1px] h-12 bg-white/10" />
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="uppercase tracking-widest text-[10px] md:text-xs opacity-60">Duration</span>
                                        <span className="text-xl md:text-2xl font-medium font-cinzel">{scene.time}</span>
                                    </div>
                                </div>
                                <button className="group relative overflow-hidden w-full py-4 bg-amber-50 rounded-xl text-black font-semibold uppercase tracking-[0.2em] text-sm hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_20px_rgba(253,230,138,0.2)]">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {scene.button} <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-amber-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </button>
                            </div>
                        ) : (
                            // Hero / Transitional text
                            <div className="pointer-events-auto flex flex-col items-center text-center max-w-3xl">
                                <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl mb-6 text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                                    {scene.title}
                                </h1>
                                <p className="text-xl md:text-3xl text-gray-200 font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] mb-10">
                                    {scene.subtitle}
                                </p>
                                {'button' in scene && scene.button && (
                                    <button className="px-10 py-5 bg-white backdrop-blur-md text-black rounded-full hover:bg-gray-200 uppercase tracking-widest text-sm font-semibold transition-all duration-300 hover:scale-[1.03] shadow-xl flex items-center gap-3 group">
                                        {scene.button} <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
