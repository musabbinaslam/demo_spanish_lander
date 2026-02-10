import React from 'react';
import { CheckCircle2, DollarSign, Shield } from 'lucide-react';

export default function WhyChooseUs() {
    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4">

                <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

                    {/* Left: Text Content */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
                                Recover The Compensation <br />
                                <span className="text-dk-primary">You Deserve</span>
                            </h2>
                            <div className="w-20 h-1.5 bg-yellow-500 mt-6 mb-6"></div>
                        </div>

                        <p className="text-lg text-slate-600 leading-relaxed">
                            California personal injury victims are entitled to compensation for all damages sustained to them, and it is our job to maximize the compensation.
                        </p>

                        <div className="bg-slate-50 border-l-4 border-dk-primary p-8 rounded-r-xl shadow-sm">
                            <h3 className="text-xl font-bold text-dk-primary mb-6 flex items-center gap-2">
                                <DollarSign className="w-6 h-6" />
                                The value of your lawsuit depends on:
                            </h3>

                            <ul className="space-y-4">
                                {[
                                    "Out of pocket hospitalization costs and medical expenses.",
                                    "Future medical costs, rehabilitation, and medication.",
                                    "Lost wages and loss of future income due to inability to work.",
                                    "Life care costs due to disability.",
                                    "Pain and suffering associated with trauma.",
                                    "Punitive damages for intentional harm."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right: Visual/Trust */}
                    <div className="relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                        <div className="bg-slate-900 text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full translate-x-10 -translate-y-10"></div>

                            <Shield className="w-16 h-16 text-yellow-500 mb-6" />

                            <h3 className="text-3xl font-serif font-bold mb-4">We Fight For You</h3>
                            <p className="text-slate-300 mb-8 leading-relaxed">
                                The California injury attorneys at DK Law Group not only handle car accidents but also help with pedestrian injuries, bicyclist accidents, bus accidents, truck accidents, and single vehicle rollovers caused by defective manufacturing.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
                                    <div className="text-yellow-400 font-bold text-3xl">98%</div>
                                    <div className="text-sm text-slate-300 uppercase tracking-wider">Success Rate <br /> In Settlements</div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
                                    <div className="text-yellow-400 font-bold text-3xl">$500M+</div>
                                    <div className="text-sm text-slate-300 uppercase tracking-wider">Recovered <br /> For Clients</div>
                                </div>
                            </div>

                            <div className="mt-10 pt-8 border-t border-white/10 text-center">
                                <p className="text-sm text-slate-400 uppercase tracking-widest mb-4">Se Habla Español</p>
                                <a href="tel:3236760909" className="inline-block bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold text-xl py-4 px-8 rounded-lg transition-transform hover:scale-105 shadow-lg">
                                    (323) 676-0909
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
