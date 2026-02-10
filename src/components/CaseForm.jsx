
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, ChevronRight, Calendar, User, Mail, Phone, MapPin, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

export default function LeadForm() {
    const [step, setStep] = useState(1);
    const [direction, setDirection] = useState(1);
    const [formData, setFormData] = useState({
        involvement: '',
        timeframe: '',
        injury: '',
        treatment: '',
        fault: '',
        lawyer: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        state: 'CA',
        accidentDate: '',
        description: '',
        consent: false,
    });
    const [isDisqualified, setIsDisqualified] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const totalSteps = 7;

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction < 0 ? 50 : -50,
            opacity: 0,
        }),
    };

    const nextStep = () => {
        setDirection(1);
        setStep((prev) => prev + 1);
    };

    const handleSelection = (field, value, logic) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (logic === 'disqualify') {
            setIsDisqualified(true);
        } else {
            nextStep();
        }
    };

    const validateStep7 = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'Required';
        if (!formData.lastName) newErrors.lastName = 'Required';
        if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email';
        if (!formData.phone || formData.phone.length < 10) newErrors.phone = 'Valid phone needed';
        if (!formData.accidentDate) newErrors.accidentDate = 'Date required';
        if (!formData.description || formData.description.length < 15) newErrors.description = 'Min 15 chars';
        if (!formData.consent) newErrors.consent = 'Required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateStep7()) {
            console.log('Submitting:', formData);
            setIsSubmitted(true);
        }
    };

    // Card Container Style for reusable clean look
    const CardContainer = ({ children, title, subtitle }) => (
        <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col h-full md:min-h-[500px]">
            {/* Header */}
            {/* Header */}
            <div className="bg-dk-primary p-6 text-center relative overflow-hidden">
                {/* Subtle Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

                <div className="relative z-10 flex flex-col gap-3">
                    <div>
                        <h2 className="text-white font-serif font-bold text-2xl">{title}</h2>
                        {subtitle && <p className="text-dk-accent text-sm font-medium mt-1 uppercase tracking-wider">{subtitle}</p>}
                    </div>

                    {/* Integrated Call CTA */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/10 mt-2 hover:bg-white/20 transition-colors cursor-pointer group" onClick={() => window.location.href = 'tel:3236760909'}>
                        <p className="text-slate-300 text-[10px] uppercase tracking-widest font-bold mb-1 group-hover:text-white transition-colors">Free Case Review 24/7</p>
                        <div className="flex items-center justify-center gap-2 text-white font-bold text-xl">
                            <Phone className="w-5 h-5 fill-current text-dk-accent group-hover:text-white transition-colors" />
                            (323) 676-0909
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-center bg-slate-50">
                {children}
            </div>

            {/* Footer info/progress */}
            {!isDisqualified && !isSubmitted && (
                <div className="bg-white border-t border-slate-100 p-4 flex justify-between items-center text-xs text-slate-400 font-medium">
                    <span>Step {step} of {totalSteps}</span>
                    <div className="flex gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>SSL Secure & Confidential</span>
                    </div>
                </div>
            )}
        </div>
    );

    const SelectionButton = ({ label, onClick, icon }) => (
        <button
            onClick={onClick}
            className="w-full group relative mb-3 p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-dk-accent hover:bg-orange-50/10 transition-all duration-200 flex items-center justify-between text-left"
        >
            <span className="font-semibold text-slate-700 text-lg group-hover:text-dk-primary transition-colors">{label}</span>
            <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-dk-accent group-hover:text-white flex items-center justify-center transition-all">
                {icon || <ChevronRight className="w-5 h-5" />}
            </div>
        </button>
    );

    if (isDisqualified) {
        return (
            <CardContainer title="Case Evaluation" subtitle="Status">
                <div className="text-center">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertCircle className="w-10 h-10 text-red-500" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">We cannot accept this case</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        Based on the information provided, your case does not meet our current criteria for representation.
                    </p>
                    <button onClick={() => window.location.reload()} className="text-dk-secondary font-semibold hover:underline">
                        Start Over
                    </button>
                </div>
            </CardContainer>
        );
    }

    if (isSubmitted) {
        return (
            <CardContainer title="Case Received" subtitle="Success">
                <div className="text-center">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Thank You</h3>
                    <p className="text-slate-600 mb-8">
                        Your information has been securely received. A legal specialist will review your case and contact you shortly.
                    </p>
                </div>
            </CardContainer>
        );
    }

    return (
        <div className="w-full">
            {/* Progress Bar Top */}
            <div className="bg-slate-200 h-1.5 w-full rounded-full mb-4 overflow-hidden">
                <motion.div
                    className="h-full bg-dk-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / totalSteps) * 100}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>

            <CardContainer title="Free Case Evaluation" subtitle="Check Your Eligibility">
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
                        className="w-full"
                    >
                        {/* Step 1: Involvement */}
                        {step === 1 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">Were you involved in a car accident?</h3>
                                <SelectionButton label="Yes" onClick={() => handleSelection('involvement', 'Yes', 'next')} />
                                <SelectionButton label="No" onClick={() => handleSelection('involvement', 'No', 'disqualify')} />
                            </div>
                        )}

                        {/* Step 2: Timeframe */}
                        {step === 2 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">When did the accident happen?</h3>
                                <SelectionButton label="Within 1 year" onClick={() => handleSelection('timeframe', 'Within 1 year', 'next')} icon={<Calendar className="w-5 h-5" />} />
                                <SelectionButton label="Over 1 year ago" onClick={() => handleSelection('timeframe', 'Over 1 year', 'disqualify')} />
                                <SelectionButton label="I don't remember" onClick={() => handleSelection('timeframe', 'Did not remember', 'disqualify')} />
                            </div>
                        )}

                        {/* Step 3: Injury */}
                        {step === 3 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">Were you injured?</h3>
                                <SelectionButton label="Yes" onClick={() => handleSelection('injury', 'Yes', 'next')} />
                                <SelectionButton label="No" onClick={() => handleSelection('injury', 'No', 'disqualify')} />
                            </div>
                        )}

                        {/* Step 4: Medical Treatment */}
                        {step === 4 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">Did you receive medical treatment?</h3>
                                <SelectionButton label="Yes" onClick={() => handleSelection('treatment', 'Yes', 'next')} />
                                <SelectionButton label="No" onClick={() => handleSelection('treatment', 'No', 'next')} />
                            </div>
                        )}

                        {/* Step 5: Fault */}
                        {step === 5 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">Was it your fault?</h3>
                                <SelectionButton label="Yes" onClick={() => handleSelection('fault', 'Yes', 'disqualify')} />
                                <SelectionButton label="No" onClick={() => handleSelection('fault', 'No', 'next')} />
                            </div>
                        )}

                        {/* Step 6: Lawyer */}
                        {step === 6 && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-dk-primary mb-6 text-center">Do you successfully have a lawyer?</h3>
                                <SelectionButton label="Yes" onClick={() => handleSelection('lawyer', 'Yes', 'next')} />
                                <SelectionButton label="No" onClick={() => handleSelection('lawyer', 'No', 'next')} />
                            </div>
                        )}

                        {/* Step 7: Final Data */}
                        {step === 7 && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <h3 className="text-xl font-serif font-bold text-dk-primary mb-4 text-center">Final Case Details</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">First Name</label>
                                        <input className={clsx("input-field", errors.firstName && "border-red-500")} placeholder="John" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Last Name</label>
                                        <input className={clsx("input-field", errors.lastName && "border-red-500")} placeholder="Doe" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                        <input className={clsx("input-field pl-10", errors.email && "border-red-500")} type="email" placeholder="john@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                        <input className={clsx("input-field pl-10", errors.phone && "border-red-500")} type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">State</label>
                                        <select className="input-field bg-white" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })}>
                                            <option value="CA">California</option>
                                            <option value="TX">Texas</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Date</label>
                                        <input type="date" className={clsx("input-field", errors.accidentDate && "border-red-500")} value={formData.accidentDate} onChange={e => setFormData({ ...formData, accidentDate: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                                    <textarea rows="2" className={clsx("input-field resize-none", errors.description && "border-red-500")} placeholder="Describe the accident..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <input type="checkbox" id="consent" className="mt-1 w-5 h-5 text-dk-primary border-slate-300 rounded focus:ring-dk-primary" checked={formData.consent} onChange={e => setFormData({ ...formData, consent: e.target.checked })} />
                                    <label htmlFor="consent" className="text-[10px] text-slate-500 leading-tight">
                                        I agree to the Terms & Conditions and Privacy Policy. I consent to receive automated calls/texts from DK Law Group at the number provided. Consent is not a condition of purchase.
                                    </label>
                                </div>
                                {errors.consent && <p className="text-red-500 text-xs">Consent is required</p>}


                                <button type="submit" className="w-full btn-primary flex justify-center items-center gap-2 group">
                                    <span>Check Eligibility Now</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>

                            </form>
                        )}

                    </motion.div>
                </AnimatePresence>
            </CardContainer>
        </div>
    );
}
