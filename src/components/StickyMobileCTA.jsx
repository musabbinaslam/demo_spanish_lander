import React, { useState, useEffect } from 'react';
import { Phone, X } from 'lucide-react';

export default function StickyMobileCTA() {
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past 400px (past the hero)
            if (window.scrollY > 400 && !isDismissed) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isDismissed]);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
            {/* Gradient fade above the bar */}
            <div className="h-4 bg-gradient-to-t from-dk-primary to-transparent"></div>

            <div className="bg-dk-primary border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
                {/* Left: Text */}
                <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm leading-tight">
                        Injured? Get Help Now
                    </p>
                    <p className="text-slate-400 text-[11px] leading-tight mt-0.5">
                        Free case review • No fees unless we win
                    </p>
                </div>

                {/* CTA Button */}
                <a
                    href="tel:3236760909"
                    className="flex items-center gap-2 bg-dk-action text-white px-4 py-2.5 rounded-full font-bold text-sm shadow-[0_0_15px_rgba(220,38,38,0.4)] animate-shake whitespace-nowrap"
                >
                    <Phone className="w-4 h-4 fill-current" />
                    Call Now
                </a>

                {/* Dismiss */}
                <button
                    onClick={() => setIsDismissed(true)}
                    className="text-slate-500 hover:text-white p-1"
                    aria-label="Dismiss"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
