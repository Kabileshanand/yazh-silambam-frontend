import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Bare Hand Techniques",
    description: "Master the ancient bare hand techniques of Silambam. Develop extreme agility, speed, raw power, and sharp focus through unarmed combat forms and defensive stances.",
    src: "/Bare Hand Techniques.png",
    route: "/bare-hand-techniques",
  },
  {
    title: "Stick Fencing",
    description: "Immerse yourself in the core art of traditional Tamil stick fencing. Master swift strikes, defensive blocks, complex rotations, and dynamic footwork patterns.",
    src: "/Stick Fencing.png",
    route: "/stick-fencing",
  },
  {
    title: "Weaponry Training",
    description: "Elevate your training by mastering traditional Tamil weaponry. Build flow and precision with double sticks, short sticks, and advanced traditional training weapons.",
    src: "/Weaponry Training.png",
    route: "/weaponry-training",
  },
];

export const ImagesScrollingAnimation = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(index);
  };

  const scrollToIndex = (index) => {
    if (!containerRef.current) return;
    const { clientWidth } = containerRef.current;
    containerRef.current.scrollTo({
      left: index * clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const nextIndex = activeIndex === 0 ? projects.length - 1 : activeIndex - 1;
    scrollToIndex(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = activeIndex === projects.length - 1 ? 0 : activeIndex + 1;
    scrollToIndex(nextIndex);
  };

  return (
    <div className="relative w-full max-w-[1200px] mx-auto py-4 pb-12">
      <div className="relative w-full flex items-center">
        {/* Navigation Buttons */}
        <button
          className="absolute top-1/2 -translate-y-1/2 w-[54px] h-[54px] rounded-full bg-[#0f0f14]/60 border border-white/10 text-white flex items-center justify-center cursor-pointer transition-all duration-300 z-10 backdrop-blur-md shadow-lg hidden lg:flex hover:bg-accent-gold hover:border-white/20 hover:shadow-[0_0_20px_rgba(235,76,76,0.5)] lg:-left-11 xl:-left-11 left-2"
          onClick={handlePrev}
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          className="absolute top-1/2 -translate-y-1/2 w-[54px] h-[54px] rounded-full bg-[#0f0f14]/60 border border-white/10 text-white flex items-center justify-center cursor-pointer transition-all duration-300 z-10 backdrop-blur-md shadow-lg hidden lg:flex hover:bg-accent-gold hover:border-white/20 hover:shadow-[0_0_20px_rgba(235,76,76,0.5)] lg:-right-11 xl:-right-0 right-10"
          onClick={handleNext}
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Scroll Container */}
        <div
          ref={containerRef}
          className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar py-4"
          onScroll={handleScroll}
        >
          {projects.map((project, i) => (
            <div key={i} className="flex-[0_0_100%] w-full snap-start flex justify-center items-center px-6">
              <motion.div
                className="w-full max-w-[1000px] bg-[#0a0a0f]/45 border border-red-500/15 shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-[24px] saturate-[1.2] rounded-[24px] flex flex-col md:flex-row items-stretch gap-10 p-10 overflow-hidden transition-all duration-300 hover:border-red-500/35 hover:shadow-[0_25px_50px_rgba(235,76,76,0.12),0_20px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] group glass-panel"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image Section */}
                <div className="flex-[1.1] min-h-[240px] md:min-h-[380px] max-h-[280px] md:max-h-[400px] w-full flex items-center justify-center bg-black/30 border border-white/5 rounded-2xl overflow-hidden relative">
                  <img
                    src={project.src}
                    alt={project.title}
                    className="max-w-[95%] max-h-[95%] w-auto h-auto object-contain rounded-xl drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Content Section */}
                <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-bold mb-3 md:mb-5 text-white tracking-tight bg-gradient-to-br from-white via-white to-red-500 bg-clip-text text-transparent">{project.title}</h3>
                  <p className="text-base text-slate-300 leading-relaxed mb-7 md:mb-9 font-normal">{project.description}</p>

                  <motion.button
                    className="inline-flex items-center gap-3 px-8 py-3.5 bg-accent-gold text-white border border-white/10 rounded-full text-[0.95rem] font-semibold tracking-wider cursor-pointer shadow-[0_4px_20px_rgba(235,76,76,0.25)] transition-all duration-300 hover:bg-[#c0392b] hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(235,76,76,0.45)] group/cta w-full md:w-auto justify-center"
                    onClick={() => navigate(project.route)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Explore Techniques</span>
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </motion.button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
        <div className="flex justify-center items-center gap-3">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-all duration-300 hover:bg-white/45 ${i === activeIndex ? "w-8 rounded-md bg-accent-gold shadow-[0_0_10px_rgba(235,76,76,0.5)]" : "bg-white/20"}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-3.5 py-2 rounded-full border border-white/10 bg-gradient-to-br from-white/18 via-white/5 to-accent-gold/10 bg-[#08080c]/50 text-white/90 text-[0.72rem] font-bold tracking-wider uppercase whitespace-nowrap cursor-pointer backdrop-blur-[18px] saturate-[1.25] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:border-accent-gold/40 hover:bg-[#14080a]/60 group/pill"
          type="button"
          onClick={handleNext}
        >
          <span>Swipe next</span>
          <ChevronRight size={14} className="transition-transform duration-200 group-hover/pill:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
