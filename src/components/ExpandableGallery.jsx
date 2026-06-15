import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PHOTOS = [
  {
    id: "photo-1",
    src: "/Events/SNS Academy.jpg",
    alt: "SNS Academy",
    title: "SNS Academy",
    subtitle: "Traditional salutations and cultural showcases",
    rotation: -15,
    x: -80,
    y: 10,
    zIndex: 10,
  },
  {
    id: "photo-2",
    src: "/Events/Sarada school.jpeg",
    alt: "Sarada School",
    title: "Sarada School",
    subtitle: "Alangara Silambam emphasizes aesthetic, flowing displays",
    rotation: -3,
    x: -10,
    y: -15,
    zIndex: 20,
  },
  {
    id: "photo-3",
    src: "/Events/Sona College.jpeg",
    alt: "Sona College",
    title: "Sona College",
    subtitle: "Weaponry program showcase",
    rotation: 12,
    x: 75,
    y: 5,
    zIndex: 30,
  },
  {
    id: "photo-4",
    src: "/Events/SNSCollege.jpg",
    alt: "SNS College",
    title: "SNS College",
    subtitle: "Cultural performance and martial arts display",
    rotation: 6,
    x: 10,
    y: 20,
    zIndex: 40,
  },
];

export default function ExpandableGallery() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="eg-section">
      <div className="eg-inner">

        {/* ── Back button ── */}
        <div className="eg-topbar">
          <AnimatePresence>
            {isExpanded && (
              <motion.button
                key="back"
                className="eg-back-btn"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => setIsExpanded(false)}
              >
                <span className="eg-back-circle">
                  <ArrowLeft size={17} />
                </span>
                <span>Go back</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ── Fan view ── */}
        <AnimatePresence mode="wait">
          {!isExpanded && (
            <motion.div
              key="fan"
              className="eg-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {PHOTOS.slice(0, 3).map((photo) => (
                <motion.div
                  key={photo.id}
                  className="eg-card eg-card--fan"
                  style={{
                    rotate: photo.rotation,
                    x: photo.x,
                    y: photo.y,
                    zIndex: photo.zIndex,
                  }}
                  whileHover={{
                    scale: 1.07,
                    y: photo.y - 18,
                    rotate: photo.rotation * 0.65,
                    zIndex: 50,
                    transition: {
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                    },
                  }}
                  onClick={() => setIsExpanded(true)}
                >
                  <div className="eg-card-img-wrap">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="eg-card-img"
                    />
                    <div className="eg-card-scrim" />
                  </div>
                  <div className="eg-card-info">
                    <p className="eg-card-title">{photo.title}</p>
                    <p className="eg-card-sub">{photo.subtitle}</p>
                  </div>
                  <div className="eg-card-ring" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Grid view ── */}
        <AnimatePresence mode="wait">
          {isExpanded && (
            <motion.div
              key="grid"
              className="eg-stage eg-stage--grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {PHOTOS.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  className="eg-card eg-card--grid"
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.32,
                    ease: "easeOut",
                    delay: index * 0.07,
                  }}
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.18 },
                  }}
                >
                  <div className="eg-card-img-wrap">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="eg-card-img"
                    />
                    <div className="eg-card-scrim" />
                  </div>
                  <div className="eg-card-info">
                    <p className="eg-card-title">{photo.title}</p>
                    <p className="eg-card-sub">{photo.subtitle}</p>
                  </div>
                  <div className="eg-card-ring" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── CTA ── */}
        <AnimatePresence>
          {!isExpanded && (
            <motion.div
              key="cta"
              className="eg-cta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <p className="eg-cta-text">
                A fierce competition celebrating skill,
                <br />
                tradition, and the warriors of Silambam.
              </p>
              <button
                className="eg-cta-btn"
                onClick={() => setIsExpanded(true)}
              >
                Explore Events
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}