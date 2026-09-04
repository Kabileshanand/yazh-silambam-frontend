import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MagicText } from "./ui/MagicText";

const ParallaxFeatureRow = ({ index, title, description, imageUrl, reverse }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative my-8 md:my-12"
    >
      {/* Background ambient glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-accent-gold/20 via-primary-maroon/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Main glass card container */}
      <div className="relative rounded-3xl bg-neutral-950/70 border border-white/10 p-6 sm:p-8 md:p-10 lg:p-12 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] group-hover:border-accent-gold/40 transition-all duration-500 overflow-hidden">
        {/* Dynamic decorative background watermark number aligned with content */}
        <span
          className={`absolute bottom-2 text-7xl md:text-9xl font-extrabold text-white/[0.04] select-none pointer-events-none font-mono transition-all duration-300 ${
            reverse ? "right-4 md:right-8" : "left-4 md:left-8"
          }`}
        >
          {formattedIndex}
        </span>

        <div
          className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16 ${
            reverse ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Content Column */}
          <div className="flex-1 text-center md:text-left z-10 w-full">
            {/* Tag / Step Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs font-semibold tracking-wider uppercase mb-4">
              <span>Technique {formattedIndex}</span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight group-hover:text-accent-gold transition-colors duration-300">
              {title}
            </h3>

            {/* Decorative Gold Accent Bar */}
            <div className="w-12 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full my-4 mx-auto md:mx-0" />

            {/* Animated Description with MagicText */}
            <div className="mt-4">
              <MagicText
                text={description}
                className="justify-center md:justify-start text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed font-light"
                offset={["start 0.85", "start 0.45"]}
              />
            </div>
          </div>

          {/* Image Column */}
          <div className="w-full sm:w-[320px] md:w-[360px] lg:w-[420px] flex-shrink-0 z-10">
            <div className="relative rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.8)] group-hover:border-accent-gold/40 group-hover:shadow-[0_20px_45px_rgba(186,15,22,0.3)] transition-all duration-500 aspect-square">
              <img
                src={imageUrl}
                alt={title}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Subtle vignette / gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ParallaxFeatureList = ({ items = [], startIndex = 0 }) => {
  return (
    <div className="flex flex-col gap-4 max-w-6xl mx-auto w-full">
      {items.map((item, index) => (
        <ParallaxFeatureRow
          key={item.title || index}
          index={startIndex + index}
          title={item.title}
          description={item.desc}
          imageUrl={item.image}
          reverse={(startIndex + index) % 2 !== 0}
        />
      ))}
    </div>
  );
};

export default ParallaxFeatureList;