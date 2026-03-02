import Navbar from "@/components/Navbar";
import React from "react";

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 flex flex-col items-center">
            <Navbar />
            <h1 className="font-cinzel text-5xl md:text-7xl mb-8 text-amber-50 drop-shadow-xl text-center">
                Our Services
            </h1>
            <p className="font-outfit text-amber-200/80 uppercase tracking-widest text-center max-w-2xl mb-16">
                Discover unparalleled luxury and targeted treatments designed to elevate your inner and outer beauty.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full">
                {/* Service 1 */}
                <div className="border border-white/10 bg-black/40 p-8 rounded-3xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <h2 className="font-cinzel text-3xl text-amber-100 mb-4">Signature Facial</h2>
                    <p className="font-light text-gray-400 mb-8 leading-relaxed">Deep exfoliation using organic botanical extracts, followed by a collagen-boosting amber mask.</p>
                    <div className="flex justify-between items-center text-amber-50 font-medium">
                        <span>$150</span>
                        <span className="opacity-60 text-sm">60 Mins</span>
                    </div>
                </div>

                {/* Service 2 */}
                <div className="border border-white/10 bg-black/40 p-8 rounded-3xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <h2 className="font-cinzel text-3xl text-amber-100 mb-4">Deep Tissue Massage</h2>
                    <p className="font-light text-gray-400 mb-8 leading-relaxed">Targeted muscle relief to untangle tension, decrease stress, and restore mobility to tired limbs.</p>
                    <div className="flex justify-between items-center text-amber-50 font-medium">
                        <span>$120</span>
                        <span className="opacity-60 text-sm">90 Mins</span>
                    </div>
                </div>

                {/* Service 3 */}
                <div className="border border-white/10 bg-black/40 p-8 rounded-3xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <h2 className="font-cinzel text-3xl text-amber-100 mb-4">Luxury Tanning</h2>
                    <p className="font-light text-gray-400 mb-8 leading-relaxed">Achieve a flawless, sun-kissed glow effortlessly with our premium express organic airbrush tan.</p>
                    <div className="flex justify-between items-center text-amber-50 font-medium">
                        <span>$65</span>
                        <span className="opacity-60 text-sm">30 Mins</span>
                    </div>
                </div>

                {/* Service 4 */}
                <div className="border border-white/10 bg-black/40 p-8 rounded-3xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <h2 className="font-cinzel text-3xl text-amber-100 mb-4">Bridal Package</h2>
                    <p className="font-light text-gray-400 mb-8 leading-relaxed">Full day treatment including hair styling, premium makeup application, and a relaxing pre-ceremony massage.</p>
                    <div className="flex justify-between items-center text-amber-50 font-medium">
                        <span>$550</span>
                        <span className="opacity-60 text-sm">5 Hours</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
