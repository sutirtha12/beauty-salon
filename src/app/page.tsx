"use client";

import SmoothScroll from "@/components/SmoothScroll";
// NOW USING THE NEW CANVAS FRAME SCRUBBER COMPONENT
import CanvasScrollExperience from "@/components/CanvasScrollExperience";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import { useEffect, useState } from "react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Force scroll position to very top of page immediately on reload
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      {/* We keep the tree rendered for GSAP, but wait to fade it in until loading is done */}
      <div
        className="w-full h-full relative"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 1.5s ease"
        }}
      >
        <Navbar />
        <SmoothScroll>
          <main className="min-h-screen bg-black">
            <CanvasScrollExperience />
          </main>
        </SmoothScroll>
      </div>
    </>
  );
}
