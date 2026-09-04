import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block mr-1.5 mt-1">
      <span className="absolute opacity-20 select-none">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
};

export const MagicText = ({
  text,
  className = "",
  offset = ["start 0.9", "start 0.45"]
}) => {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset,
  });

  const words = (text || "").split(" ");

  return (
    <p
      ref={container}
      className={`flex flex-wrap ${
        className.includes("justify-") ? "" : "justify-center"
      } ${className}`}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1 / words.length);

        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
};

export default MagicText;
