import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Sword, 
  Shield, 
  Target, 
  Award, 
  Users, 
  Star,
  Activity
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";

const FEATURES = [
  {
    id: "barehand",
    label: "Bare Hand Technique",
    icon: <Zap size={20} />,
    image: "/Barehand Techniques.jpeg",
    description: "Master fundamental bare hand techniques of Silambam. Build agility, speed, and focus without weapons.",
    link: "/bare-hand-techniques"
  },
  {
    id: "stick",
    label: "Stick Fencing",
    icon: <Sword size={20} />,
    image: "/Stick Fencing.jpeg",
    description: "Learn the core art of Tamil stick fencing. Discover dynamic strikes, blocks, and footwork.",
    link: "/stick-fencing"
  },
  {
    id: "weaponry",
    label: "Weaponry Training",
    icon: <Shield size={20} />,
    image: "/Weaponry Training.jpeg",
    description: "Train with traditional Tamil weapons. Master advanced techniques and deepen your practice.",
    link: "/weaponry-training"
  }
];

const AUTO_PLAY_INTERVAL = 4000;
const ITEM_HEIGHT = 70;

const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarousel() {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  const currentIndex = ((step % FEATURES.length) + FEATURES.length) % FEATURES.length;

  const nextStep = useCallback(() => {
    setStep((prev) => prev + 1);
  }, []);

  const handleChipClick = (index) => {
    if (index === currentIndex) {
      navigate(FEATURES[index].link);
      return;
    }
    const diff = (index - currentIndex + FEATURES.length) % FEATURES.length;
    if (diff > 0) setStep((s) => s + diff);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused]);

  const getCardStatus = (index) => {
    const diff = index - currentIndex;
    const len = FEATURES.length;

    let normalizedDiff = diff;
    if (diff > len / 2) normalizedDiff -= len;
    if (diff < -len / 2) normalizedDiff += len;

    if (normalizedDiff === 0) return "active";
    if (normalizedDiff === -1) return "prev";
    if (normalizedDiff === 1) return "next";
    return "hidden";
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto my-8 px-4">
      <div className="relative overflow-hidden rounded-[2.5rem] flex flex-col lg:flex-row min-h-[600px] lg:aspect-video border border-white/8 bg-[#0a0a0a]">
        {/* Sidebar */}
        <div className="w-full lg:w-[40%] min-h-[350px] lg:h-full bg-accent-gold relative z-30 flex flex-col items-center justify-center overflow-hidden p-8 lg:p-0">
          <div className="absolute left-0 right-0 h-20 z-40 pointer-events-none top-0 bg-gradient-to-b from-accent-gold via-accent-gold/80 to-transparent" />
          <div className="absolute left-0 right-0 h-20 z-40 pointer-events-none bottom-0 bg-gradient-to-t from-accent-gold via-accent-gold/80 to-transparent" />
          
          <div className="relative w-full h-full flex items-center justify-center z-20">
            {FEATURES.map((feature, index) => {
              const isActive = index === currentIndex;
              const distance = index - currentIndex;
              const wrappedDistance = wrap(
                -(FEATURES.length / 2),
                FEATURES.length / 2,
                distance
              );

              return (
                <motion.div
                  key={feature.id}
                  animate={{
                    y: wrappedDistance * ITEM_HEIGHT,
                    opacity: 1 - Math.abs(wrappedDistance) * 0.35,
                    scale: isActive ? 1 : 0.9,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                  }}
                  className="absolute flex items-center justify-center"
                >
                  <button
                    onClick={() => handleChipClick(index)}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className={cn(
                      "relative flex items-center gap-4 px-6 py-4 rounded-full border bg-transparent text-left transition-all duration-500 ease-out whitespace-nowrap cursor-pointer",
                      isActive 
                        ? "bg-white text-accent-gold border-white z-10 shadow-lg" 
                        : "border-white/15 text-white/60 hover:text-white"
                    )}
                  >
                    <div className="flex items-center justify-center transition-colors duration-500 ease-out text-current">
                      {feature.icon}
                    </div>
                    <span className="text-sm font-semibold uppercase tracking-wider">
                      {feature.label}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-[500px] lg:h-full bg-white/[0.02] flex items-center justify-center p-16 lg:p-8 overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="relative w-[90%] max-w-[600px] aspect-[1.27/1] flex items-center justify-center">
            {FEATURES.map((feature, index) => {
              const status = getCardStatus(index);
              const isActive = status === "active";
              const isPrev = status === "prev";
              const isNext = status === "next";

              return (
                <motion.div
                  key={feature.id}
                  initial={false}
                  onClick={() => isActive && navigate(feature.link)}
                  animate={{
                    x: isActive ? 0 : isPrev ? -120 : isNext ? 120 : 0,
                    scale: isActive ? 1 : isPrev || isNext ? 0.85 : 0.7,
                    opacity: isActive ? 1 : isPrev || isNext ? 0.5 : 0,
                    rotate: isPrev ? -5 : isNext ? 5 : 0,
                    zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 25,
                  }}
                  className={cn(
                    "absolute inset-0 rounded-[1.5rem] overflow-hidden border border-white/10 bg-black origin-center shadow-[0_30px_60px_rgba(0,0,0,0.6)]",
                    isActive ? "cursor-pointer" : ""
                  )}
                >
                  <img
                    src={feature.image}
                    alt={feature.label}
                    className={cn(
                      "w-full h-full object-contain transition-all duration-700 ease-out",
                      isActive ? "" : "grayscale blur-[2px] brightness-[0.6]"
                    )}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
