import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        name: "Maria G.",
        location: "Los Angeles, CA",
        text: "After my car accident, I didn't know what to do. They handled everything and got me $45,000. I didn't pay a single dollar upfront.",
        rating: 5,
        caseType: "Car Accident",
    },
    {
        name: "Carlos R.",
        location: "Riverside, CA",
        text: "I was hurt at work and thought I had no options. They fought for me and won. The whole process was easy and stress-free.",
        rating: 5,
        caseType: "Workplace Injury",
    },
    {
        name: "Jennifer L.",
        location: "San Bernardino, CA",
        text: "I slipped and fell at a grocery store. They took my case when other firms wouldn't. Settled for more than I ever expected.",
        rating: 5,
        caseType: "Slip & Fall",
    },
    {
        name: "Roberto M.",
        location: "Orange County, CA",
        text: "My family was in a bad accident. They treated us like family, kept us updated every step, and got us the compensation we deserved.",
        rating: 5,
        caseType: "Auto Accident",
    },
];

function StarRating({ rating }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
            ))}
        </div>
    );
}

export default function Testimonials() {
    const [active, setActive] = useState(0);

    // Auto-rotate every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const goTo = (index) => {
        setActive((index + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-16 md:py-24 bg-dk-primary relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-10 left-10 w-64 h-64 bg-dk-secondary rounded-full blur-[120px] opacity-20"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-yellow-500 rounded-full blur-[100px] opacity-10"></div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-dk-accent font-bold text-sm uppercase tracking-[0.2em] mb-3">
                        Real Results
                    </p>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">
                        What Our Clients Say
                    </h2>
                </div>

                {/* Testimonial Cards - Desktop Grid */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((t, index) => (
                        <div
                            key={index}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group"
                        >
                            <Quote className="w-8 h-8 text-dk-accent/30 mb-4 group-hover:text-dk-accent/60 transition-colors" />
                            <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                                "{t.text}"
                            </p>
                            <div className="border-t border-white/10 pt-4">
                                <StarRating rating={t.rating} />
                                <p className="text-white font-bold text-sm mt-2">{t.name}</p>
                                <p className="text-slate-500 text-xs">{t.location}</p>
                                <span className="inline-block mt-2 text-[10px] uppercase tracking-wider font-bold text-dk-accent bg-dk-accent/10 px-2 py-0.5 rounded-full">
                                    {t.caseType}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Testimonial Carousel - Mobile */}
                <div className="md:hidden">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                        <Quote className="w-8 h-8 text-dk-accent/40 mb-4" />
                        <p className="text-slate-300 text-base leading-relaxed mb-6 italic min-h-[96px]">
                            "{testimonials[active].text}"
                        </p>
                        <div className="border-t border-white/10 pt-4">
                            <StarRating rating={testimonials[active].rating} />
                            <p className="text-white font-bold text-sm mt-2">{testimonials[active].name}</p>
                            <p className="text-slate-500 text-xs">{testimonials[active].location}</p>
                            <span className="inline-block mt-2 text-[10px] uppercase tracking-wider font-bold text-dk-accent bg-dk-accent/10 px-2 py-0.5 rounded-full">
                                {testimonials[active].caseType}
                            </span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-6">
                        <button
                            onClick={() => goTo(active - 1)}
                            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActive(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${i === active ? 'bg-dk-accent w-6' : 'bg-white/30'
                                        }`}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => goTo(active + 1)}
                            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
