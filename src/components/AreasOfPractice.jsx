import React from 'react';
import { Car, User, Truck, Bike, Activity, AlertTriangle, ChevronRight } from 'lucide-react';

const practices = [
    { icon: Car, title: "Car Accidents" },
    { icon: User, title: "Pedestrian Accidents" },
    { icon: Truck, title: "Truck Accidents" },
    { icon: Bike, title: "Motorcycle Accidents" },
    { icon: Activity, title: "Slip and Fall" },
    { icon: AlertTriangle, title: "Wrongful Death" },
];

export default function AreasOfPractice() {
    return (
        <section className="bg-slate-900 py-20">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
                        Our Areas of Practice
                    </h2>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Our attorneys are ready to handle your injury claim if you or your family suffered any of the following:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {practices.map((item, index) => (
                        <div key={index} className="group relative bg-slate-800 border border-slate-700 hover:border-yellow-500/50 rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-1">
                            <div className="flex flex-col items-center text-center space-y-6">

                                {/* Icon Circle */}
                                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700 group-hover:border-yellow-500 transition-colors">
                                    <item.icon className="w-10 h-10 text-white group-hover:text-yellow-500 transition-colors" />
                                </div>

                                <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                                    {item.title}
                                </h3>

                                <button className="text-xs font-bold tracking-widest text-slate-400 uppercase border border-slate-600 px-6 py-2 rounded hover:bg-yellow-500 hover:text-slate-900 hover:border-yellow-500 transition-all flex items-center gap-2">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
