import React from 'react';
import { motion } from 'framer-motion';
import ExpandableGallery from '../components/ExpandableGallery';
import { MagicText } from '../components/ui/MagicText';
import NeuralNoise from '../components/NeuralNoise';

const Events = () => {
  return (
    <div
      className="relative min-h-screen bg-black text-white overflow-x-hidden pb-24"
      style={{ position: 'relative', background: 'transparent' }}
    >
      {/* Background canvas */}
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.65} speed={0.0005} />

      {/* Dark overlay for rich contrast */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-[1px] pointer-events-none z-0" />

      {/* ── Section 1: Full-screen hero ── */}
      <section className="events-hero">
        <div className="events-hero-bg" />
        <div className="events-hero-overlay" />
        <div className="events-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="events-hero-title">
              <span className="events-hero-title-top">MAJOR</span>
              <span className="events-hero-title-bottom">EVENTS</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Narrative Scroll Text ── */}
      <section className="pt-20 md:pt-28 pb-6 md:pb-8 px-6 relative z-10">
        <div className="max-w-6xl mx-auto px-2 sm:px-4 text-center">
          <MagicText
            text="At Yazh Silambam Academy, we don't just train students. We bring the ancient Tamil martial art of Silambam alive on stage, in temples, and within prestigious school campuses. Over the years, our students have proudly represented our academy at major venues, captivating audiences with powerful performances that blend tradition, discipline, and excellence."
            className="text-white/90 text-base md:text-lg lg:text-xl font-light leading-relaxed mb-8"
          />
          <motion.p
            className="text-white/60 text-base sm:text-lg italic mt-4 font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Explore our cherished performance showcases below:
          </motion.p>
        </div>
      </section>

      {/* ── Section 3: Interactive Events Showcase ── */}
      <section className="relative z-10 pt-0 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
              Performances &amp; Tournaments
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Interactive <span className="text-accent-gold">Showcase</span>
            </h2>

            <div className="w-16 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mx-auto my-4" />

            <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto font-light">
              Explore key event categories and tournament highlights. Switch between the Featured Stage view or the Bento Grid layout.
            </p>
          </motion.div>

          <ExpandableGallery />
        </div>
      </section>

    </div>
  );
};

export default Events;
