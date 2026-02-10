import React from 'react';
import CaseForm from './CaseForm';
import AreasOfPractice from './AreasOfPractice';
import WhyChooseUs from './WhyChooseUs';
import Testimonials from './Testimonials';
import UrgencyBanner from './UrgencyBanner';
import StickyMobileCTA from './StickyMobileCTA';
import { Star, Clock, Shield, Award } from 'lucide-react';

// Temporary placeholders until image generation is available
const californiaBg = "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"; // California Highway

export default function Home() {
    return (
        <>
            {/* HERO SECTION - Premium Split Layout */}
            <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-8 pb-16 lg:py-0 overflow-hidden">

                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src={californiaBg} alt="California Highway" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60 lg:to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-12 gap-12 items-center">

                    {/* Left Content (Value Prop) */}
                    <div className="lg:col-span-7 text-center lg:text-left space-y-8">

                        {/* Trust Badge */}
                        <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-1.5 backdrop-blur-sm">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">#1 Rated Injury Law Firm</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight uppercase">
                            It's Time To <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Take Action</span>
                        </h1>

                        <div className="space-y-4">
                            <p className="text-2xl md:text-3xl text-white font-bold tracking-wide uppercase">
                                We Fight For You
                            </p>
                            <p className="text-xl text-slate-300 font-light">
                                Only Pay Us If We Settle.
                            </p>
                        </div>


                        {/* Trust Indicators */}
                        <div className="hidden md:grid md:grid-cols-3 gap-6 pt-4 border-t border-slate-700/50 mt-8">
                            <div className="text-left">
                                <div className="flex items-center gap-2 text-white font-bold text-lg">
                                    <Clock className="w-5 h-5 text-dk-accent" /> 24/7
                                </div>
                                <p className="text-slate-400 text-xs uppercase tracking-wide">Availability</p>
                            </div>
                            <div className="text-left">
                                <div className="flex items-center gap-2 text-white font-bold text-lg">
                                    <Shield className="w-5 h-5 text-dk-accent" /> 98%
                                </div>
                                <p className="text-slate-400 text-xs uppercase tracking-wide">Success Rate</p>
                            </div>
                            <div className="text-left hidden md:block">
                                <div className="flex items-center gap-2 text-white font-bold text-lg">
                                    <Award className="w-5 h-5 text-dk-accent" /> $500M+
                                </div>
                                <p className="text-slate-400 text-xs uppercase tracking-wide">Recovered</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Content (Form) */}
                    <div className="lg:col-span-5 w-full">
                        <div className="relative">
                            {/* Decorative Elements behind form */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

                            <CaseForm />
                        </div>
                    </div>

                </div>
            </section>

            {/* URGENCY BANNER - Statute of Limitations */}
            <UrgencyBanner />

            {/* AREAS OF PRACTICE */}
            <AreasOfPractice />

            {/* TESTIMONIALS */}
            <Testimonials />

            {/* WHY CHOOSE US */}
            <WhyChooseUs />

            {/* STICKY MOBILE CTA - Appears on scroll */}
            <StickyMobileCTA />
        </>
    );
}
