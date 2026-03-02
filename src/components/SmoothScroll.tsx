"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

export default function SmoothScroll({ children }: { children: ReactNode }) {
    // Ultra-smooth settings: lerp drastically reduced to 0.04, duration increased
    return (
        <ReactLenis root options={{ lerp: 0.06, duration: 1.5, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
