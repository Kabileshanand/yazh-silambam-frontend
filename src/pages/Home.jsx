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

                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        pointerEvents: 'none',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.1, delay: 0.4, ease: 'easeOut' }}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            width: 'min(88vw, 480px)',
                            gap: 0,
                        }}
                    >
                        <img
                            src="/Yazhlogo.png"
                            alt="Main Logo"
                            style={{
                                width: '75%',
                                height: 'auto',
                                filter: 'drop-shadow(0 0 24px rgba(0,0,0,0.7))',
                            }}
                        />
                        <img
                            src="/Yazhsilambam.png"
                            alt="Text Logo"
                            style={{
                                width: '100%',
                                height: 'auto',
                                marginTop: '-2rem',
                                filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.8))',
                            }}
                        />
                    </motion.div>
                </div>
            </div>

            {/* All sections below hero wrapped in a single dark overlay */}
            <div className="bg-black/55">
                {/* About */}
                <AboutUsSection />

                {/* What We Provide */}
                <section className="pt-20" id="what-we-provide">
                    <div className="container">
                        <div className="text-center mb-8">
                            <motion.h2
                                className="section-title swing-text-reveal"
                                initial={{ backgroundPosition: '100% 0%' }}
                                whileInView={{ backgroundPosition: '0% 0%' }}
                                transition={{ duration: 1.2, ease: 'easeOut' }}
                                viewport={{ once: true, margin: '-50px' }}
                            >
                                What We Provide
                            </motion.h2>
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