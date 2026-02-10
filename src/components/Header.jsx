
import React from 'react';
import { Phone, Award } from 'lucide-react';

export default function Header() {
    return (
        <header className="bg-dk-primary shadow-lg py-4 sticky top-0 z-50 border-b border-white/10">
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo / Branding */}
                <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="bg-white/10 p-2 md:p-2.5 rounded-xl border border-white/10 backdrop-blur-sm">
                        <span className="text-slate-200 font-serif text-xl md:text-2xl font-bold leading-none">DK</span>
                    </div>
                    <div>
                        <h1 className="text-sm md:text-2xl font-bold text-white leading-none font-serif tracking-wide max-w-[150px] md:max-w-none">
                            DK Law - Injuries, Accidents and More
                        </h1>
                        <p className="hidden md:block text-[10px] text-slate-400 font-medium tracking-[0.2em] uppercase mt-1.5">
                            Fighting For Your Rights
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Trust Badge (Hidden on mobile) */}
                    <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-white bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                        <Award className="w-4 h-4 text-dk-accent" />
                        <span className="tracking-wide">Top Rated Attorney 2025</span>
                    </div>

                    {/* Call to Action Button */}
                    <a
                        href="tel:3236760909"
                        className="group flex items-center gap-2 md:gap-3 bg-dk-action hover:bg-red-600 text-white px-3 py-2 md:px-6 md:py-3 rounded-full font-bold shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all transform hover:scale-105 active:scale-95 animate-shake"
                    >
                        <div className="bg-white/20 p-1.5 rounded-full group-hover:rotate-12 transition-transform">
                            <Phone className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                        </div>
                        <div className="flex flex-col text-left leading-tight">
                            <span className="hidden md:block text-[10px] opacity-90 font-bold uppercase tracking-widest">Free Consultation</span>
                            <span className="text-xs md:text-lg tracking-wide whitespace-nowrap">323-676-0909</span>
                        </div>
                    </a>
                </div>
            </div>
        </header>
    );
}
