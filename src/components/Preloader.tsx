"use client";
import React, { useEffect, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Force scroll position to very top of page immediately on reload
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
        window.scrollTo(0, 0);

        // Lock overflow so user cannot scroll accidentally while preloader is active
        document.body.style.overflow = "hidden";

        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    // Slide up the preloader once loaded
                    gsap.to(".preloader-wrapper", {
                        yPercent: -100,
                        duration: 1.2,
                        ease: "expo.inOut",
                        onComplete: () => {
                            // Release the scroll lock
                            document.body.style.overflow = "";
                            onComplete();
                        },
                    });
                },
            });

            // Animate the horizontal loading bar
            tl.to(
                ".progress-bar",
                {
                    width: "100%",
                    duration: 2.5, // 2.5 seconds loading simulation
                    ease: "power2.inOut",
                    onUpdate: function () {
                        setProgress(Math.round(this.progress() * 100));
                    },
                }
            );
        });
        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div className="preloader-wrapper fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-black text-white">
            <div className="font-cinzel text-4xl md:text-6xl mb-12 tracking-[0.2em] uppercase text-amber-50 drop-shadow-lg text-center">
                Beauty by Chloe
            </div>
            <div className="w-64 md:w-96 h-[3px] bg-white/10 relative overflow-hidden rounded-full shadow-inner">
                <div className="progress-bar absolute top-0 left-0 h-full bg-amber-200 w-0" />
            </div>
            <div className="mt-6 text-amber-200/80 text-xs md:text-sm tracking-[0.3em] font-light">
                ENTER THE SANCTUARY {progress}%
            </div>
        </div>
    );
}
