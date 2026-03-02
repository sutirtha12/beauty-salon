import Navbar from "@/components/Navbar";
import React from "react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black text-white pt-32 px-6 md:px-12 flex flex-col items-center">
            <Navbar />
            <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-16 justify-between mt-12">
                <div className="flex-1">
                    <h1 className="font-cinzel text-5xl md:text-7xl mb-6 text-amber-50 leading-tight">
                        Reserve<br /> Your Sanctuary
                    </h1>
                    <p className="font-light text-gray-400 max-w-md mb-12 text-lg">
                        Consultations for customized beauty routines are complimentary. Reach out to schedule your getaway today.
                    </p>

                    <div className="flex flex-col gap-8 mb-16">
                        <div>
                            <div className="font-outfit uppercase tracking-widest text-xs text-amber-200/50 mb-2">Location</div>
                            <div className="text-xl">428 Beverly Drive, Suite A<br />Beverly Hills, CA 90212</div>
                        </div>
                        <div>
                            <div className="font-outfit uppercase tracking-widest text-xs text-amber-200/50 mb-2">Contact</div>
                            <div className="text-xl">concierge@beautybychloe.inc<br />(310) 555-0199</div>
                        </div>
                        <div>
                            <div className="font-outfit uppercase tracking-widest text-xs text-amber-200/50 mb-2">Hours</div>
                            <div className="text-xl leading-relaxed">Tue–Sat: 9am - 8pm<br />Sun: 10am - 6pm<br />Monday: Closed for deep cleaning</div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-white/5 border border-white/10 p-10 md:p-14 rounded-3xl backdrop-blur-md">
                    <form className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="uppercase tracking-widest text-xs text-amber-100 font-outfit">Full Name</label>
                            <input type="text" className="bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-amber-200 transition-colors" placeholder="Emma Watson" />
                        </div>

                        <div className="flex flex-col gap-2 mt-4">
                            <label className="uppercase tracking-widest text-xs text-amber-100 font-outfit">Email Address</label>
                            <input type="email" className="bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-amber-200 transition-colors" placeholder="emma@example.com" />
                        </div>

                        <div className="flex flex-col gap-2 mt-4">
                            <label className="uppercase tracking-widest text-xs text-amber-100 font-outfit">Inquiry</label>
                            <textarea rows={4} className="bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-amber-200 transition-colors resize-none" placeholder="I would like to book a signature spa..."></textarea>
                        </div>

                        <button className="mt-8 bg-amber-50 text-black uppercase tracking-widest font-bold py-5 rounded-xl hover:bg-amber-200 transition-colors shadow-[0_0_20px_rgba(253,230,138,0.3)]">
                            Send Request
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
