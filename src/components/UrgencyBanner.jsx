import React from 'react';
import { AlertTriangle, Clock } from 'lucide-react';

export default function UrgencyBanner() {
    return (
        <section className="relative bg-gradient-to-r from-red-900 via-red-800 to-red-900 py-8 md:py-12 overflow-hidden">
            {/* Animated background pulse */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(220,38,38,0.3)_0%,_transparent_70%)] animate-pulse"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center md:text-left">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                        <div className="bg-white/10 p-3 rounded-full border border-white/20">
                            <AlertTriangle className="w-8 h-8 text-yellow-400" />
                        </div>
                    </div>

                    {/* Text */}
                    <div className="space-y-1">
                        <h3 className="text-white font-serif font-bold text-xl md:text-2xl">
                            Don't Wait — California Has a 2-Year Deadline
                        </h3>
                        <p className="text-red-200 text-sm md:text-base max-w-xl">
                            Under California law, you have only <strong className="text-white">2 years</strong> from the date of your injury to file a claim. After that, you may lose your right to compensation forever.
                        </p>
                    </div>

                    {/* CTA */}
                    <div className="flex-shrink-0">
                        <a
                            href="tel:3236760909"
                            className="inline-flex items-center gap-2 bg-white text-red-800 px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-yellow-50 transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap"
                        >
                            <Clock className="w-4 h-4" />
                            Act Now — Call Free
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
