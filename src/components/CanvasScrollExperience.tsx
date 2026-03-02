"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Assume we have 150 frames in public/frames/ called frame_0001.jpg etc.
// For this placeholder, we'll try to use the ones we have or a specific structure
// We now have 192 extracted frames
const frameCount = 192;
const currentFrame = (index: number) =>
    `/frames/frame_${index.toString().padStart(4, "0")}.jpg`;

const scenes = [
    {
        hero: true, // Marker for front one
        title: "Beauty by Chloe",
        subtitle: "A Sanctuary of Luxury",
        uniqueText: "Immerse yourself. Scroll slowly to step inside the ultimate beauty and wellness retreat.",
        startFrame: 0,
        endFrame: 25
    },
    {
        title: "The Reception",
        subtitle: "Step into tranquility. We're here to pamper you.",
        startFrame: 35,
        endFrame: 65
    },
    {
        service: "Signature Spa",
        desc: "Rejuvenate your skin with our deeply hydrating and cleansing premium spa.",
        price: "$120",
        time: "60 Min",
        button: "Book Spa",
        startFrame: 80,
        endFrame: 105
    },
    {
        service: "Deep Tissue Massage",
        desc: "Release tension and soothe your muscles in a serene, calm atmosphere.",
        price: "$95",
        time: "45 Min",
        button: "Book Massage",
        startFrame: 120,
        endFrame: 145
    },
    {
        service: "Luxury Tanning",
        desc: "Achieve the perfect sun-kissed glow effortlessly.",
        price: "$50",
        time: "30 Min",
        button: "Book Tanning",
        startFrame: 160,
        endFrame: 185
    }
];

export default function CanvasScrollExperience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const uiPanelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        // Set canvas dimensions
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Preload images
        const images: HTMLImageElement[] = [];
        const airpods = { frame: 0 }; // Object for GSAP to animate

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
        }

        // Render first frame immediately
        images[0].onload = () => {
            context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
        };

        let ctx = gsap.context(() => {
            // 1. The Canvas Frame Scrubbing Animation
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=750%", // Increased speed (lower number = faster scroll through video)
                    scrub: 0.8, // 0.8 sec smooth catch-up momentum instead of 1.2
                    pin: true,
                    anticipatePin: 1,
                },
            });

            // Animate the 'frame' property of our object from 0 to max index
            tl.to(airpods, {
                frame: frameCount - 1,
                snap: "frame", // SNAP to exact whole numbers since we are drawing whole frames
                ease: "none",
                onUpdate: () => {
                    // Whenever the frame updates, draw the corresponding preloaded image
                    const frameIndex = airpods.frame;
                    if (images[frameIndex] && images[frameIndex].complete) {
                        // Maintain aspect ratio cover logic
                        const img = images[frameIndex];
                        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                        const x = (canvas.width / 2) - (img.width / 2) * scale;
                        const y = (canvas.height / 2) - (img.height / 2) * scale;

                        context.clearRect(0, 0, canvas.width, canvas.height);
                        context.drawImage(img, x, y, img.width * scale, img.height * scale);
                    }
                },
            });

            // 2. Animate the UI overlays precisely at specific sections of the scroll timeline
            scenes.forEach((scene, i) => {
                if (!uiPanelsRef.current[i]) return;

                // Convert frame counts to timeline progress (0.0 to 1.0)
                const sceneStartProgress = scene.startFrame / frameCount;
                const sceneEndProgress = scene.endFrame / frameCount;

                // Add to main timeline
                if (i === 0) {
                    // First scene is already visible, just setup position
                    gsap.set(uiPanelsRef.current[i], { opacity: 1, y: 0 });
                } else {
                    gsap.set(uiPanelsRef.current[i], { opacity: 0, y: 50 });
                    // Appear
                    tl.to(uiPanelsRef.current[i], {
                        opacity: 1,
                        y: 0,
                        duration: 0.03, // Super rapid snap in
                        ease: "power2.out"
                    }, sceneStartProgress);
                }

                // Disappear
                if (i !== scenes.length - 1) { // Don't hide the last one immediately
                    tl.to(uiPanelsRef.current[i], {
                        opacity: 0,
                        y: -50,
                        duration: 0.03, // Snap out
                        ease: "power2.in"
                    }, sceneEndProgress);
                }
            });

        }, containerRef);

        // Handle resize
        const handleResize = () => {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Redraw current frame
            if (images[airpods.frame] && images[airpods.frame].complete) {
                const img = images[airpods.frame];
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;
                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            ctx.revert();
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black text-white">
            {/* The Single Canvas that plays the frames as you scroll */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            />

            {/* Dark Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 pointer-events-none z-[10]" />

            {/* UI Panels Layered on Top */}
            <div className="absolute inset-0 pointer-events-none z-[20]">
                {scenes.map((scene, idx) => (
                    <div
                        key={idx}
                        ref={(el) => {
                            uiPanelsRef.current[idx] = el;
                        }}
                        className={`absolute inset-0 flex items-center justify-center p-6 sm:p-12 ${idx === 0 ? 'opacity-100' : 'opacity-0'}`}
                    >
                        {scene.hero ? (
                            <div className="pointer-events-auto flex flex-col items-center text-center max-w-4xl px-4">
                                <h1 className="font-cinzel text-4xl sm:text-5xl md:text-7xl lg:text-9xl mb-4 text-amber-50 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                                    {scene.title}
                                </h1>
                                <p className="text-lg md:text-3xl font-outfit text-amber-200/90 tracking-widest uppercase mb-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                    {scene.subtitle}
                                </p>
                                <div className="max-w-md border border-white/20 p-6 rounded-2xl bg-black/40 backdrop-blur-md shadow-2xl">
                                    <p className="font-light text-xs md:text-base text-gray-200 leading-relaxed italic">
                                        {scene.uniqueText}
                                    </p>
                                </div>
                            </div>
                        ) : scene.service ? (
                            <div className="pointer-events-auto bg-black/50 backdrop-blur-2xl border border-white/10 p-6 md:p-12 rounded-3xl shadow-2xl max-w-xl w-full text-center flex flex-col items-center mx-4">
                                <div className="w-12 h-1 bg-amber-200/50 mb-6 rounded-full" />
                                <h2 className="font-cinzel text-2xl md:text-5xl text-amber-50 mb-3 drop-shadow-lg">
                                    {scene.service}
                                </h2>
                                <p className="text-gray-300 text-sm md:text-lg font-light leading-relaxed mb-8 max-w-md">
                                    {scene.desc}
                                </p>
                                <div className="flex w-full justify-between items-center mb-8 text-amber-100/90 text-sm md:text-base border-t border-b border-white/10 py-3 px-4 gap-2">
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="uppercase tracking-widest text-[10px] md:text-xs opacity-60">Price</span>
                                        <span className="text-lg md:text-2xl font-medium font-cinzel">{scene.price}</span>
                                    </div>
                                    <div className="w-[1px] h-10 bg-white/10" />
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="uppercase tracking-widest text-[10px] md:text-xs opacity-60">Duration</span>
                                        <span className="text-lg md:text-2xl font-medium font-cinzel">{scene.time}</span>
                                    </div>
                                </div>
                                <button className="group relative overflow-hidden w-full py-4 bg-amber-50 rounded-xl text-black font-semibold uppercase tracking-[0.2em] text-xs md:text-sm hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_20px_rgba(253,230,138,0.2)]">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {scene.button} <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-amber-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </button>
                            </div>
                        ) : (
                            <div className="pointer-events-auto flex flex-col items-center text-center max-w-3xl px-4">
                                <h1 className="font-cinzel text-3xl md:text-7xl lg:text-8xl mb-6 text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                                    {scene.title}
                                </h1>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
