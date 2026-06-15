import React from 'react';
import { motion } from 'framer-motion';
import ExpandableGallery from '../components/ExpandableGallery';
const Events = () => (
  <div className="relative bg-black text-white overflow-x-hidden">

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

        <motion.div
          className="events-hero-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        >
          <p className="events-hero-para">
            At Yazh Silambam Academy, we don't just train students. We bring
            the ancient Tamil martial art of Silambam alive on stage, in temples,
            and within school campuses. Over the years, our students have proudly
            represented our academy at prestigious venues across Salem, mesmerizing
            audiences with powerful performances that blend tradition, discipline,
            and excellence.
          </p>
          <p className="events-hero-sub">
            Here are some of our most cherished performances and venues:
          </p>
        </motion.div>
      </div>
    </section>

    {/* ── Section 2: Interactive Showcase ── */}
    <section className="events-showcase-section">
      <div className="events-showcase-inner">
        <motion.div
          className="events-showcase-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="events-showcase-title">
            INTERACTIVE{" "}
            <span style={{ color: "#ba0f16", fontStyle: "italic" }}>
              SHOWCASE
            </span>
          </h2>
          <p className="events-showcase-desc">
            Click on the cards below to explore key event categories and
            highlights from our training sessions and tournament showcases.
          </p>
        </motion.div>

        <ExpandableGallery />
      </div>
    </section>

  </div>
);

export default Events;