import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { coaches } from "../data/coaches";

const safeImage = (e) => {
  console.warn("Coach image failed to load, using placeholder:", e.target.src);
  e.target.src = "https://images.unsplash.com/photo-1507005911827-430973e27004?auto=format&fit=crop&q=80&w=400";
};


const useResponsive = () => {
  const [screenSize, setScreenSize] = useState('lg');

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 480) setScreenSize('xs');
      else if (width < 640) setScreenSize('sm');
      else if (width < 768) setScreenSize('md');
      else setScreenSize('lg');
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return screenSize;
};

export default function CoachCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const navigate = useNavigate();
  const screenSize = useResponsive();

  const getResponsiveValues = () => {
    switch (screenSize) {
      case 'xs': return { containerRadius: 110, profileSize: 45, centerCardWidth: '220px' };
      case 'sm': return { containerRadius: 130, profileSize: 55, centerCardWidth: '240px' };
      case 'md': return { containerRadius: 160, profileSize: 65, centerCardWidth: '260px' };
      default: return { containerRadius: 200, profileSize: 80, centerCardWidth: '280px' };
    }
  };

  const { containerRadius, profileSize, centerCardWidth } = getResponsiveValues();
  const containerSize = containerRadius * 2 + 150;

  const getRotation = useCallback(
    (index) => (index - activeIndex) * (360 / coaches.length),
    [activeIndex]
  );

  const next = () => setActiveIndex((i) => (i + 1) % coaches.length);
  const prev = () => setActiveIndex((i) => (i - 1 + coaches.length) % coaches.length);

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <section className="py-32 overflow-hidden bg-transparent text-white">
      <div className="container">
        <div className="text-center mb-16">
          <motion.h2
            className="section-title swing-text-reveal"
            initial={{ backgroundPosition: "100% 0%" }}
            whileInView={{ backgroundPosition: "0% 0%" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Our Coaches
          </motion.h2>
        </div>

        <div
          className="flex flex-col items-center relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Main Navigation Arrows (Side) */}
          <button onClick={prev} className="absolute top-1/2 -translate-y-1/2 left-0 bg-transparent border-none text-white/20 hover:text-white hover:scale-110 transition-all duration-300 z-25 hidden md:block"><ChevronLeft size={32} /></button>
          <button onClick={next} className="absolute top-1/2 -translate-y-1/2 right-0 bg-transparent border-none text-white/20 hover:text-white hover:scale-110 transition-all duration-300 z-25 hidden md:block"><ChevronRight size={32} /></button>

          <div
            className="relative flex items-center justify-center aspect-square"
            style={{ width: containerSize, height: containerSize }}
          >
            {/* Center Area: Styled Card like the screenshot */}
            <AnimatePresence mode="wait">
              <motion.div
                key={coaches[activeIndex].id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute z-20 bg-[#0a0c10] border border-white/8 rounded-[1.5rem] p-6 pt-14 text-center shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                style={{ width: centerCardWidth }}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full p-[3px] bg-[#0a0c10] border border-white/10 overflow-hidden">
                  <img
                    src={coaches[activeIndex].profile}
                    alt={coaches[activeIndex].name}
                    onError={safeImage}
                    className="w-full h-full aspect-square object-cover rounded-full"
                  />
                </div>

                <div className="flex flex-col items-center">
                  <h3 className="text-2xl font-bold mb-3 text-white">{coaches[activeIndex].name}</h3>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-2">
                    <Briefcase size={14} className="opacity-60" />
                    <span>{coaches[activeIndex].role}</span>
                  </div>

                  <div className="flex items-center justify-center gap-4 mt-6">
                    <button onClick={prev} className="bg-white/5 border border-white/10 text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200 hover:bg-white/10"><ChevronLeft size={16} /></button>
                    <button 
                      className="bg-accent-gold text-white border-none px-6 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all duration-200 hover:bg-accent-gold hover:-translate-y-0.5"
                      onClick={() => navigate(`/coach/${coaches[activeIndex].id}`)}
                    >
                      Connect
                    </button>
                    <button onClick={next} className="bg-white/5 border border-white/10 text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200 hover:bg-white/10"><ChevronRight size={16} /></button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Orbiting Avatars */}
            {coaches.map((p, i) => {
              const rotation = getRotation(i);
              const isActive = i === activeIndex;

              return (
                <motion.div
                  key={p.id}
                  animate={{
                    transform: `rotate(${rotation}deg) translateY(-${containerRadius}px)`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 20,
                  }}
                  className="absolute flex items-center justify-center z-10"
                  style={{
                    width: profileSize,
                    height: profileSize,
                    position: "absolute",
                    top: `calc(50% - ${profileSize / 2}px)`,
                    left: `calc(50% - ${profileSize / 2}px)`,
                    zIndex: isActive ? 25 : 15,
                  }}
                >
                  <motion.div
                    animate={{ rotate: -rotation }}
                    transition={{ type: "spring", stiffness: 150, damping: 20 }}
                    className="avatar-counter-rotate"
                  >
                    <img
                      key={p.profile}
                      src={p.profile}
                      alt={p.name}
                      onError={safeImage}
                      onClick={() => setActiveIndex(i)}
                      className={`w-full h-full aspect-square object-cover rounded-full border-2 cursor-pointer transition-all duration-300 hover:scale-115 hover:border-accent-gold ${isActive ? "border-accent-gold shadow-[0_0_15px_rgba(186,15,22,0.4)] scale-110" : "border-white/20"}`}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {coaches.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-1.5 h-1.5 rounded-full border-none cursor-pointer transition-all duration-300 ${index === activeIndex ? "bg-white scale-125" : "bg-white/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

