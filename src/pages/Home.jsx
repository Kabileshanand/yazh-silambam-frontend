import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

import Contact from './Contact';
import { ImagesScrollingAnimation } from '../components/ImagesScrollingAnimation';
import AboutUsSection from '../components/AboutUsSection';
import CoachesSection from '../components/CoachesSection';
import NeuralNoise from '../components/NeuralNoise';

const Home = () => {
    const [isMobile, setIsMobile] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollTo) {
            setTimeout(() => {
                const el = document.getElementById(location.state.scrollTo);
                if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }, 100);
        }
    }, [location]);

    useEffect(() => {
        const mql = window.matchMedia('(max-width: 767px)');
        const update = () => setIsMobile(mql.matches);
        update();
        mql.addEventListener('change', update);
        return () => mql.removeEventListener('change', update);
    }, []);

    // ── Independent Position Controls ──
    // You can adjust the Logo and Text independently for Desktop and Mobile:
    const logoPosition = isMobile
        ? { top: '50%', left: '50%', width: 'min(70vw, 310px)' }
        : { top: '50%', left: '50%', width: '330px' };

    const textPosition = isMobile
        ? { top: '74%', left: '50%', width: 'min(88vw, 440px)' }
        : { top: '76%', left: '50%', width: '480px' };

    return (
        <div
            className="home-page overflow-x-hidden min-h-screen"
            style={{ position: 'relative', background: 'transparent' }}
        >
            {/* Background animation */}
            <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />

            {/* Hero */}
            <div className="cover-hero-sticky">
                <picture>
                    <source
                        srcSet="/Home%20Page%20Cover%20Image%20Mobile.png"
                        media="(max-width: 767px)"
                    />
                    <img
                        src="/Home%20Page%20Cover%20Image.png"
                        alt="Yazh Silambam Academy"
                        className="cover-hero-img"
                        draggable={false}
                    />
                </picture>

                {/* Subtle bottom gradient fade to soften edge without darkening pillars */}
                <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 md:h-36 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none z-10" />

                {/* ── 1. EMBLEM LOGO (Independent Position) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: logoPosition.top,
                        left: logoPosition.left,
                        transform: 'translate(-50%, -50%)',
                        zIndex: 10,
                        pointerEvents: 'none',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 5,
                                ease: "easeInOut",
                                repeat: Infinity,
                                delay: 1.5,
                            }}
                        >
                            <img
                                src="/Yazhlogo.png"
                                alt="Main Logo"
                                style={{
                                    width: logoPosition.width,
                                    height: 'auto',
                                    filter: 'drop-shadow(0 0 28px rgba(0,0,0,0.85))',
                                }}
                            />
                        </motion.div>
                    </motion.div>
                </div>

                {/* ── 2. TEXT LOGO (Independent Position) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: textPosition.top,
                        left: textPosition.left,
                        transform: 'translate(-50%, -50%)',
                        zIndex: 10,
                        pointerEvents: 'none',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 5,
                                ease: "easeInOut",
                                repeat: Infinity,
                                delay: 1.7,
                            }}
                        >
                            <img
                                src="/Yazhsilambam.png"
                                alt="Text Logo"
                                style={{
                                    width: textPosition.width,
                                    height: 'auto',
                                    filter: 'drop-shadow(0 0 24px rgba(0,0,0,0.9))',
                                }}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* All sections below hero wrapped in a single dark overlay */}
            <div className="bg-black/80">
                {/* About */}
                <AboutUsSection />

                {/* What We Provide */}
                <section className="pt-20" id="what-we-provide">
                    <div className="container">
                        <div className="text-center mb-8">
                            <motion.h2
                                className="section-title"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                            >
                                What We <span className="text-accent-gold">Provide</span>
                            </motion.h2>
                            <div className="w-16 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mx-auto mt-2" />
                        </div>
                    </div>
                    <ImagesScrollingAnimation />
                </section>

                {/* Coaches */}
                <CoachesSection />

                {/* Contact */}
                <Contact showHero={false} isShow={false} />
            </div>
        </div>
    );
};

export default Home;