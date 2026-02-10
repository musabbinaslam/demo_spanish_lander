
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-dk-primary text-slate-400 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">

                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="md:col-span-2">
                        <Link to="/" className="text-white font-serif text-2xl font-bold hover:text-dk-accent transition-colors">DK Law Group</Link>
                        <p className="mt-4 text-sm text-slate-500 max-w-sm">
                            Dedicated to fighting for the rights of accident victims across California. We handle the legal battle so you can focus on recovery.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Contact</h4>
                        <ul className="space-y-2 text-sm">
                            <li>Los Angeles, CA</li>
                            <li><a href="tel:3236760909" className="hover:text-white transition-colors">323-676-0909</a></li>
                            <li>Consultations are always free.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Disclaimer - Small Print */}
                <div className="border-t border-slate-800 pt-8 text-center md:text-left">
                    <p className="text-[10px] leading-relaxed text-slate-600 text-justify">
                        ADVERTISING. WE ARE NOT A LAW FIRM. By submitting this form, you agree to be contacted by Case Settlement through various methods,
                        including SMS messages, phone calls and emails. You consent to the use of automated technology, such as an automatic telephone dialing system,
                        SMS/MMS messages, and prerecorded voice messages. These communications may include messages from our marketing partners and third-party vendors.
                        If you are on a "do not call" list, submitting this form constitutes your consent to be contacted. Communications may be made outside of normal business hours.
                        Submitting this form does not create any professional relationship. Message and data rates may apply to SMS messages.
                        Your personal information will be kept secure and will not be sold to third parties.
                        To stop receiving communications, simply reply "STOP" to our SMS messages or follow the unsubscribe instructions in our emails.
                    </p>
                </div>

                <div className="mt-8 text-center text-xs text-slate-600">
                    &copy; {new Date().getFullYear()} DK Law Group. All rights reserved. Not a specific lawyer referral service.
                </div>
            </div>
        </footer>
    );
}
