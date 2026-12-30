import React, { useEffect, useState } from 'react';
import { Instagram, Youtube, ArrowRight, Mail, Phone, User, PenTool, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import LocationMap from '../components/LocationMap';
import FireEmbersBackground from '../components/FireEmbersBackground';

const Contact = ({ showHero = true, isShow = true }) => {
    const location = useLocation();
    const [submitState, setSubmitState] = useState({ type: '', message: '' });
    const prefilledMessage = location.state?.prefilledMessage || '';

    useEffect(() => {
        if (!location.state?.scrollToForm) return undefined;

        const timeoutId = setTimeout(() => {
            const formSection = document.getElementById('contact-form');
            if (formSection) {
                const top = formSection.getBoundingClientRect().top + window.scrollY - 105;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }, 120);

        return () => clearTimeout(timeoutId);
    }, [location.state]);

    const handleInquirySubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const name = formData.get('name')?.toString().trim() || '';
        const email = formData.get('email')?.toString().trim() || '';
        const phone = formData.get('phone')?.toString().trim() || '';
        const message = formData.get('message')?.toString().trim() || '';

        const whatsappNumber = '919360282959';

        let whatsappMessage = `*New Enquiry from Website*\n\n`;
        whatsappMessage += `*Name:* ${name}\n`;
        whatsappMessage += `*Phone:* ${phone}\n`;
        if (email) {
            whatsappMessage += `*Email:* ${email}\n`;
        }
        whatsappMessage += `\n*Message:*\n${message}`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');

        event.currentTarget.reset();
        setSubmitState({ type: 'success', message: 'Opening WhatsApp...' });
        setTimeout(() => setSubmitState({ type: '', message: '' }), 3000);
    };

    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden">
            
            {/* ── Unique Fire Embers & Martial Dojo Atmosphere Background ── */}
            <FireEmbersBackground />

            {/* ── SECTION 1: Full-viewport Hero ── */}
            {showHero && (
                <section
                    className="relative w-full mt-[65px] sm:mt-0 overflow-hidden flex items-center justify-center z-10 bg-black aspect-[16/10] sm:aspect-[21/9] md:aspect-auto md:min-h-screen"
                >
                    {/* Background image */}
                    <img
                        src="/contact-bg.jpg"
                        alt="Contact Us"
                        className="absolute inset-0 w-full h-full object-contain md:object-cover object-center"
                    />

                    {/* Subtle dark overlay */}
                    <div
                        className="absolute inset-0 bg-black/40"
                    />

                    {/* CONTACT US text */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative z-10 text-center font-black text-white uppercase px-4"
                        style={{
                            fontSize: 'clamp(2rem, 8vw, 8.5rem)',
                            letterSpacing: '0.05em',
                            lineHeight: 1.1,
                            textShadow: '0 4px 35px rgba(0,0,0,0.85)',
                        }}
                    >
                        Contact Us
                    </motion.h1>
                </section>
            )}

            {/* ── SECTION 2: Contact Form ── */}
            <section id="contact-form" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                {/* Left: Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="pt-4"
                >
                    <h1
                        className="font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
                        style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}
                    >
                        Let's build a<br />
                        <span className="text-accent-gold">greatest</span> team<br />
                        together!
                    </h1>
                    <p className="text-base md:text-lg text-white/70 mb-12 leading-relaxed max-w-md font-light">
                        Whether you're a beginner or advancing your skills, our classes are designed
                        to help you grow stronger and more confident with every session.
                    </p>

                    <div className="space-y-6 mt-12">
                        {/* Email Block */}
                        <div className="flex items-center gap-5 p-3.5 rounded-2xl bg-neutral-950/60 border border-white/10 backdrop-blur-md hover:border-accent-gold/40 transition-colors w-fit">
                            <div className="w-12 h-12 rounded-xl border border-accent-gold/30 bg-accent-gold/15 flex items-center justify-center shrink-0">
                                <Mail size={20} className="text-accent-gold" />
                            </div>
                            <div className="pr-4">
                                <p className="text-[11px] font-semibold tracking-widest text-white/50 uppercase">Email Us</p>
                                <a
                                    className="text-sm sm:text-base font-medium text-white hover:text-accent-gold transition-colors cursor-pointer"
                                    href="mailto:yazhsilambam2022@gmail.com"
                                >
                                    yazhsilambam2022@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Phone Block */}
                        <div className="flex items-center gap-5 p-3.5 rounded-2xl bg-neutral-950/60 border border-white/10 backdrop-blur-md hover:border-accent-gold/40 transition-colors w-fit">
                            <div className="w-12 h-12 rounded-xl border border-accent-gold/30 bg-accent-gold/15 flex items-center justify-center shrink-0">
                                <Phone size={20} className="text-accent-gold" />
                            </div>
                            <div className="pr-4">
                                <p className="text-[11px] font-semibold tracking-widest text-white/50 uppercase">Call / WhatsApp</p>
                                <a
                                    className="text-sm sm:text-base font-medium text-white hover:text-accent-gold transition-colors cursor-pointer"
                                    href="tel:+919360282959"
                                >
                                    +91 93602 82959
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Form + Social */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-6"
                >
                    {/* Form Card */}
                    <div className="bg-neutral-950/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] hover:border-accent-gold/30 transition-all duration-300">
                        <div className="mb-8">
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Get in touch</h2>
                            <div className="w-12 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full"></div>
                        </div>

                        <form className="space-y-5" onSubmit={handleInquirySubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Name Input */}
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User size={16} className="text-white/40" />
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Name"
                                        required
                                        className="w-full bg-neutral-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none transition-all"
                                    />
                                </div>
                                {/* Email Input */}
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail size={16} className="text-white/40" />
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email (Optional)"
                                        className="w-full bg-neutral-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none transition-all"
                                    />
                                </div>
                            </div>

                            {/* Phone Input */}
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Phone size={16} className="text-white/40" />
                                </div>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    required
                                    className="w-full bg-neutral-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none transition-all"
                                />
                            </div>

                            {/* Message Input */}
                            <div className="relative">
                                <div className="absolute top-4 left-0 pl-4 pointer-events-none">
                                    <PenTool size={16} className="text-white/40" />
                                </div>
                                <textarea
                                    name="message"
                                    placeholder="Your Message / Program Interest..."
                                    rows="4"
                                    required
                                    defaultValue={prefilledMessage}
                                    className="w-full bg-neutral-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none transition-all resize-none"
                                />
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={submitState.type === 'loading'}
                                    className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-accent-gold to-primary-maroon text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-[0_0_25px_rgba(186,15,22,0.4)] disabled:opacity-50 cursor-pointer"
                                >
                                    <Send size={16} />
                                    <span>{submitState.type === 'loading' ? 'Sending...' : 'Send Inquiry via WhatsApp'}</span>
                                </button>
                                {submitState.message && (
                                    <p className={`mt-3 text-center text-sm ${submitState.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                                        {submitState.message}
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Social Cards Container */}
                    <div className="bg-neutral-950/80 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                        {/* Instagram */}
                        <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/[0.03] transition-colors">
                            <div className="mb-5 w-12 h-12 rounded-2xl flex items-center justify-center bg-accent-gold/15 border border-accent-gold/30">
                                <Instagram size={20} className="text-accent-gold" />
                            </div>
                            <h3 className="text-sm font-bold text-white mb-1.5">Follow us on Instagram</h3>
                            <p className="text-xs text-white/60 mb-5 leading-relaxed font-light">
                                Stay updated with our latest training videos, events, and workshops.
                            </p>
                            <a
                                href="https://www.instagram.com/yazh_silambam?igsh=MXcwZWsyMWFleHp6dw=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-gold hover:text-red-400 transition-colors cursor-pointer"
                            >
                                <span>Join our Instagram</span>
                                <ArrowRight size={14} />
                            </a>
                        </div>

                        {/* YouTube */}
                        <div className="flex-1 p-8 hover:bg-white/[0.03] transition-colors">
                            <div className="mb-5 w-12 h-12 rounded-2xl flex items-center justify-center bg-accent-gold/15 border border-accent-gold/30">
                                <Youtube size={20} className="text-accent-gold" />
                            </div>
                            <h3 className="text-sm font-bold text-white mb-1.5">Subscribe on YouTube</h3>
                            <p className="text-xs text-white/60 mb-5 leading-relaxed font-light">
                                Watch authentic form tutorials, stick combat demonstrations, and performances.
                            </p>
                            <a
                                href="https://youtube.com/@yazhsilambam?si=Rnyb8ZEMOC1jhhVL"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-gold hover:text-red-400 transition-colors cursor-pointer"
                            >
                                <span>Visit our Channel</span>
                                <ArrowRight size={14} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ── SECTION 3: Since 2021 + Map ── */}
            {isShow && (
                <section className="relative z-10 overflow-hidden pb-24">

                    {/* SINCE 2021 outlined watermark */}
                    <div
                        className="w-full text-center select-none pointer-events-none"
                        aria-hidden="true"
                        style={{
                            fontSize: 'clamp(4rem, 14vw, 10rem)',
                            fontWeight: 900,
                            letterSpacing: '0.06em',
                            color: 'transparent',
                            WebkitTextStroke: '3px rgba(255,255,255,0.24)',
                            lineHeight: 1.1,
                            paddingTop: '2rem',
                            paddingBottom: '0.5rem',
                        }}
                    >
                        SINCE 2021
                    </div>

                    <motion.h2
                        className="text-3xl md:text-4xl font-extrabold text-white text-center mb-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        Find Us Here
                    </motion.h2>

                    <motion.p
                        className="text-sm text-white/60 text-center mb-10 font-light"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Yazh Silambam Academy — Salem, Tamil Nadu
                    </motion.p>

                    <motion.div
                        className="max-w-4xl mx-auto px-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <a
                            href="https://share.google/rWPyEpAGgRpQE2f4O"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none', width: '100%', display: 'block' }}
                            className="cursor-pointer"
                        >
                            <LocationMap
                                location="Yazh Silambam Academy"
                                coordinates="Salem, Tamil Nadu"
                            />
                        </a>
                    </motion.div>
                </section>
            )}

        </div>
    );
};

export default Contact;
