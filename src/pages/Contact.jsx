import React, { useState } from 'react';
import { Instagram, Youtube, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import LocationMap from '../components/LocationMap';

const Contact = ({ showHero = true, isShow = true }) => {
    const [submitState, setSubmitState] = useState({ type: '', message: '' });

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
        <div className="relative">

            {/* ── SECTION 1: Full-viewport Hero ── */}
            {showHero && (
                <section
                    className="relative w-full overflow-hidden flex items-center justify-center"
                    style={{ minHeight: '100vh' }}
                >
                    {/* Background image */}
                    <img
                        src="/contact-bg.jpg"
                        alt="Contact Us"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Subtle dark overlay */}
                    <div
                        className="absolute inset-0"
                        style={{ background: 'rgba(30, 0, 0, 0.45)' }}
                    />

                    {/* CONTACT US text */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="relative z-10 text-center font-black text-white uppercase"
                        style={{
                            fontSize: 'clamp(3.5rem, 12vw, 9rem)',
                            letterSpacing: '0.05em',
                            lineHeight: 1,
                            textShadow: '0 4px 40px rgba(0,0,0,0.5)',
                        }}
                    >
                        Contact Us
                    </motion.h1>
                </section>
            )}

            {/* ── SECTION 2: Contact Form ── */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

                {/* Left: Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <h1
                        className="font-extrabold text-white leading-tight mb-6"
                        style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
                    >
                        Let&apos;s build a{' '}
                        <span style={{ color: '#c0392b' }}>greatest</span>{' '}
                        team together!
                    </h1>
                    <p className="text-base md:text-lg text-gray-400 mb-10 leading-relaxed max-w-md">
                        Whether you&apos;re a beginner or advancing your skills, our classes are designed
                        to help you grow stronger and more confident with every session.
                    </p>

                    <div className="space-y-6">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Email</p>
                            <a
                                className="text-base font-medium text-white hover:text-red-400 transition-colors"
                                href="mailto:yazhsilambam2022@gmail.com"
                            >
                                yazhsilambam2022@gmail.com
                            </a>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Phone</p>
                            <a
                                className="text-base font-medium text-white hover:text-red-400 transition-colors"
                                href="tel:+919360282959"
                            >
                                +91 93602 82959
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Form + Social */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                >
                    <form className="space-y-6" onSubmit={handleInquirySubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border-b border-gray-600 focus-within:border-red-500 transition-colors">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    required
                                    className="w-full pb-3 pt-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
                                />
                            </div>
                            <div className="border-b border-gray-600 focus-within:border-red-500 transition-colors">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email (Optional)"
                                    className="w-full pb-3 pt-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="border-b border-gray-600 focus-within:border-red-500 transition-colors">
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone"
                                required
                                className="w-full pb-3 pt-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
                            />
                        </div>

                        <div className="border-b border-gray-600 focus-within:border-red-500 transition-colors">
                            <textarea
                                name="message"
                                placeholder="Message"
                                rows="4"
                                required
                                className="w-full pb-3 pt-1 bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none resize-none"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={submitState.type === 'loading'}
                                className="mt-2 px-8 py-3 border border-white text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-all duration-300 rounded-full disabled:opacity-50"
                            >
                                {submitState.type === 'loading' ? 'Sending...' : 'Send Inquiry'}
                            </button>
                            {submitState.message && (
                                <p className={`mt-3 text-sm ${submitState.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                                    {submitState.message}
                                </p>
                            )}
                        </div>
                    </form>

                    {/* Social Cards */}
                    <div
                        className="mt-10 grid grid-cols-2 gap-px rounded-2xl overflow-hidden"
                        style={{ background: 'rgba(255,255,255,0.06)' }}
                    >
                        <div className="flex flex-col items-start p-6" style={{ background: 'rgba(20,10,10,0.6)' }}>
                            <div
                                className="mb-4 p-3 rounded-xl flex items-center justify-center"
                                style={{ background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.3)' }}
                            >
                                <Instagram size={18} style={{ color: '#c0392b' }} />
                            </div>
                            <h3 className="text-sm font-bold text-white mb-1">Follow us on Instagram</h3>
                            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                                Stay updated with our latest events and classes.
                            </p>
                            <a
                                href="https://www.instagram.com/yazh_silambam?igsh=MXcwZWsyMWFleHp6dw=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs font-medium hover:text-red-400 transition-colors"
                                style={{ color: '#c0392b' }}
                            >
                                Join our Instagram <ArrowRight size={13} />
                            </a>
                        </div>

                        <div className="flex flex-col items-start p-6" style={{ background: 'rgba(20,10,10,0.6)' }}>
                            <div
                                className="mb-4 p-3 rounded-xl flex items-center justify-center"
                                style={{ background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.3)' }}
                            >
                                <Youtube size={18} style={{ color: '#c0392b' }} />
                            </div>
                            <h3 className="text-sm font-bold text-white mb-1">Subscribe us on YouTube</h3>
                            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                                Tutorials, performances, and training — all in one place.
                            </p>
                            <a
                                href="https://youtube.com/@yazhsilambam?si=Rnyb8ZEMOC1jhhVL"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs font-medium hover:text-red-400 transition-colors"
                                style={{ color: '#c0392b' }}
                            >
                                Visit our YouTube <ArrowRight size={13} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ── SECTION 3: Since 2021 + Map ── */}
            {isShow && (
                <section className="relative bg-black overflow-hidden pb-20">

                    {/* SINCE 2021 outlined watermark */}
                    <div
                        className="w-full text-center select-none pointer-events-none"
                        aria-hidden="true"
                        style={{
                            fontSize: 'clamp(4rem, 14vw, 10rem)',
                            fontWeight: 900,
                            letterSpacing: '0.06em',
                            color: 'transparent',
                            WebkitTextStroke: '1.5px rgba(255,255,255,0.15)',
                            lineHeight: 1.1,
                            paddingTop: '2.5rem',
                            paddingBottom: '1rem',
                        }}
                    >
                        SINCE 2021
                    </div>

                    <motion.h2
                        className="text-3xl md:text-4xl font-bold text-white text-center mb-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        Find Us Here
                    </motion.h2>

                    <motion.p
                        className="text-sm text-gray-400 text-center mb-10"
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