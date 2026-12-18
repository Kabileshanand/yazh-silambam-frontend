import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { eventsAPI } from "../api";

const DEFAULT_PHOTOS = [
  {
    id: "photo-1",
    src: "/Events/SNS Academy.jpg",
    alt: "SNS Academy",
    title: "SNS Academy Showcase",
    subtitle: "Traditional salutations and cultural demonstration displaying foundational forms, Suvadu Murai, and synchronized team movements.",
    category: "School Performance",
    date: "Cultural Fest",
    location: "SNS Academy, Coimbatore"
  },
  {
    id: "photo-2",
    src: "/Events/Sarada school.jpeg",
    alt: "Sarada School",
    title: "Sarada Vidyalaya Demonstration",
    subtitle: "Alangara Silambam emphasizing aesthetic, flowing stick spins, ribbon arts, and dynamic artistic rhythm for large youth audiences.",
    category: "Alangara Silambam",
    date: "Youth Championship",
    location: "Sarada Vidyalaya, Salem"
  },
  {
    id: "photo-3",
    src: "/Events/Sona College.jpeg",
    alt: "Sona College",
    title: "Sona College of Technology",
    subtitle: "High-intensity weaponry program and combat martial demonstration showcasing advanced double-stick and blade techniques.",
    category: "Weaponry & Combat",
    date: "State Symposium",
    location: "Sona College Grounds, Salem"
  },
  {
    id: "photo-4",
    src: "/Events/SNSCollege.jpg",
    alt: "SNS College",
    title: "SNS College of Engineering",
    subtitle: "Grand heritage exhibition and traditional martial arts performance celebrating the ancient Tamil warrior legacy.",
    category: "College Showcase",
    date: "Heritage Exhibition",
    location: "SNS College Main Arena"
  },
];

export default function ExpandableGallery() {
  const [viewMode, setViewMode] = useState("stage"); // "stage" | "grid"
  const [events, setEvents] = useState(DEFAULT_PHOTOS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await eventsAPI.getAll();
        if (res.data.success && res.data.events && res.data.events.length > 0) {
          const mappedEvents = res.data.events.map((e, index) => ({
            id: e._id || e.id || `event-${index}`,
            src: e.imageUrl,
            alt: e.title,
            title: e.title,
            subtitle: e.subtitle,
            category: e.category || "Academy Event",
            date: e.date || "Recent Event",
            location: e.location || "Salem, Tamil Nadu"
          }));
          setEvents(mappedEvents);
        } else {
          setEvents(DEFAULT_PHOTOS);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
        setEvents(DEFAULT_PHOTOS);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const displayPhotos = events.length > 0 ? events : DEFAULT_PHOTOS;
  const currentPhoto = displayPhotos[currentIndex] || displayPhotos[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayPhotos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + displayPhotos.length) % displayPhotos.length);
  };

  if (loading) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* ── Clean Top View Switcher ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <span className="text-xs uppercase tracking-widest text-white/50 font-semibold">
          View Mode
        </span>

        <div className="inline-flex p-1 rounded-full bg-neutral-900/90 border border-white/15 backdrop-blur-md">
          <button
            onClick={() => setViewMode("stage")}
            className={`px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              viewMode === "stage"
                ? "bg-accent-gold text-white shadow-[0_0_20px_rgba(186,15,22,0.6)]"
                : "text-white/60 hover:text-white"
            }`}
          >
            Featured Stage
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              viewMode === "grid"
                ? "bg-accent-gold text-white shadow-[0_0_20px_rgba(186,15,22,0.6)]"
                : "text-white/60 hover:text-white"
            }`}
          >
            Bento Grid
          </button>
        </div>
      </div>

      {/* ── OPTION 1: FEATURED CINEMATIC STAGE ── */}
      <AnimatePresence mode="wait">
        {viewMode === "stage" && (
          <motion.div
            key="stage-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-8"
          >
            {/* Grand Featured Hero Stage Card */}
            <div className="relative rounded-3xl bg-neutral-950/80 border border-white/15 p-6 sm:p-10 lg:p-12 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Background ambient lighting */}
              <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent-gold/15 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-maroon/20 rounded-full blur-[120px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                
                {/* Photo Preview with Expand Icon */}
                <div className="lg:col-span-7 relative group">
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border-2 border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)] group-hover:border-accent-gold/50 transition-all duration-500 bg-black">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentPhoto.id}
                        src={currentPhoto.src}
                        alt={currentPhoto.alt}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="w-full h-full object-cover object-center"
                      />
                    </AnimatePresence>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />

                    {/* Expand Lightbox Button */}
                    <button
                      onClick={() => setLightboxPhoto(currentPhoto)}
                      className="absolute bottom-4 right-4 p-3 rounded-full bg-black/70 hover:bg-accent-gold text-white border border-white/20 transition-all duration-300 backdrop-blur-md opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg cursor-pointer"
                      title="View Fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Index Counter Pill */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 border border-white/15 text-white/90 text-xs font-mono font-medium backdrop-blur-md">
                      {String(currentIndex + 1).padStart(2, "0")} / {String(displayPhotos.length).padStart(2, "0")}
                    </div>
                  </div>
                </div>

                {/* Event Information Column */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  
                  {/* Category Pill */}
                  <div className="px-3.5 py-1 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs font-semibold tracking-wider uppercase mb-4 w-fit">
                    {currentPhoto.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3">
                    {currentPhoto.title}
                  </h3>

                  {/* Meta Tags (Location & Date) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/60 mb-6 font-light">
                    <span>{currentPhoto.location}</span>
                    <span className="text-white/30">•</span>
                    <span>{currentPhoto.date}</span>
                  </div>

                  {/* Gold Divider */}
                  <div className="w-14 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mb-6" />

                  {/* Subtitle / Description */}
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                    {currentPhoto.subtitle}
                  </p>

                  {/* Controls: Prev / Next Buttons */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handlePrev}
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 hover:bg-accent-gold border border-white/15 hover:border-accent-gold text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                      title="Previous Event"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 hover:bg-accent-gold border border-white/15 hover:border-accent-gold text-white transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                      title="Next Event"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    {/*
                    <button
                      onClick={() => setLightboxPhoto(currentPhoto)}
                      className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all backdrop-blur-md cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-accent-gold" />
                      <span>Full View</span>
                    </button>
                    */}
                  </div>

                </div>

              </div>
            </div>

            {/* Thumbnail Filmstrip Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
              {displayPhotos.map((photo, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={photo.id}
                    onClick={() => setCurrentIndex(index)}
                    className={`relative rounded-2xl overflow-hidden border p-1.5 transition-all duration-300 text-left group cursor-pointer ${
                      isActive
                        ? "border-accent-gold shadow-[0_0_25px_rgba(186,15,22,0.4)] scale-[1.02] bg-neutral-900/90"
                        : "border-white/10 opacity-65 hover:opacity-100 hover:border-white/30 bg-neutral-950/60"
                    }`}
                  >
                    <div className="aspect-[16/10] rounded-xl overflow-hidden mb-2 relative">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {isActive && (
                        <div className="absolute inset-0 border-2 border-accent-gold rounded-xl pointer-events-none" />
                      )}
                    </div>
                    <div className="px-1.5 pb-1">
                      <p className="text-xs font-bold text-white group-hover:text-accent-gold transition-colors line-clamp-1">
                        {photo.title}
                      </p>
                      <p className="text-[11px] text-white/50 line-clamp-1 mt-0.5">
                        {photo.location}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── OPTION 2: LUXURY BENTO GRID ── */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" && (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          >
            {displayPhotos.map((photo, index) => {
              const isLarge = index % 3 === 0;
              const spanClass = isLarge ? "lg:col-span-7" : "lg:col-span-5";

              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative rounded-3xl bg-neutral-950/75 border border-white/10 p-6 backdrop-blur-xl hover:border-accent-gold/50 transition-all duration-500 shadow-xl hover:shadow-[0_20px_50px_rgba(186,15,22,0.25)] flex flex-col justify-between overflow-hidden cursor-pointer ${spanClass}`}
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-5 border border-white/10 shadow-lg bg-black">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 border border-white/15 text-accent-gold text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                      {photo.category}
                    </div>

                    <div className="absolute bottom-3 right-3 p-2 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white group-hover:text-accent-gold transition-colors tracking-tight mb-2">
                      {photo.title}
                    </h4>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-light line-clamp-2 mb-4">
                      {photo.subtitle}
                    </p>
                    <div className="flex items-center justify-between text-xs text-white/50 pt-3 border-t border-white/10 font-light">
                      <span>{photo.location}</span>
                      <span>{photo.date}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FULLSCREEN LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxPhoto(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-accent-gold text-white transition-all border border-white/20 cursor-pointer z-20"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl w-full bg-neutral-950 border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full bg-black max-h-[70vh]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 bg-neutral-900/90 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-accent-gold uppercase tracking-wider">
                    {lightboxPhoto.category}
                  </span>
                  <span className="text-xs text-white/50">{lightboxPhoto.date}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  {lightboxPhoto.title}
                </h3>
                <p className="text-white/80 text-sm sm:text-base font-light leading-relaxed mb-4">
                  {lightboxPhoto.subtitle}
                </p>
                <div className="text-xs text-white/60 font-light">
                  <span>{lightboxPhoto.location}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
