import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ParallaxFeatureRow = ({ title, description, imageUrl, reverse }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.5],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );
  const y = useTransform(scrollYProgress, [0, 1], [-50, 0]);

  return (
    <div
      ref={ref}
      className={`min-h-screen flex items-center justify-center gap-16 lg:gap-40 py-16 flex-col md:flex-row text-center md:text-left ${reverse ? "md:flex-row-reverse" : ""
        }`}
    >
      <motion.div style={{ y }} className="flex-1 max-w-sm">
        <div className="text-4xl md:text-5xl lg:text-6xl font-bold leading-none text-white">
          {title}
        </div>
        <motion.p style={{ y }} className="text-white/70 mt-10 leading-relaxed">
          {description}
        </motion.p>
      </motion.div>

      <motion.div style={{ opacity, clipPath }} className="relative flex-shrink-0">
        <img
          src={imageUrl}
          className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] object-cover shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]"
          alt={title}
        />
      </motion.div>
    </div>
  );
};

export const ParallaxFeatureList = ({ items = [], startIndex = 0 }) => {
  return (
    <div className="flex flex-col px-6 md:px-10">
      {items.map((item, index) => (
        <ParallaxFeatureRow
          key={item.title || index}
          title={item.title}
          description={item.desc}
          imageUrl={item.image}
          reverse={(startIndex + index) % 2 !== 0}
        />
      ))}
    </div>
  );
};