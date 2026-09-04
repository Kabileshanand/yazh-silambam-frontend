import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { coaches } from "../data/coaches";
import NeuralNoise from "../components/NeuralNoise";
import { MagicText } from "../components/ui/MagicText";

const CoachProfile = () => {
  const { id } = useParams();
  const coach = coaches.find((c) => c.id === parseInt(id)) || coaches[0];
  const navigate = useNavigate();

  const safeImage = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1507005911827-430973e27004?auto=format&fit=crop&q=80&w=600";
  };

  return (
    <div
      className="relative min-h-screen text-white overflow-x-hidden pb-24"
      style={{ position: "relative", background: "transparent" }}
    >
      {/* Background canvas */}
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.65} speed={0.0005} />

      {/* Dark overlay for rich contrast */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-[1px] pointer-events-none z-0" />

      {/* Floating Sticky Back Button (clean text badge) */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-24 left-4 sm:left-6 md:left-10 z-50"
      >
        <button
          onClick={() => navigate("/#meet-our-coaches", { state: { scrollTo: "meet-our-coaches" } })}
          className="inline-flex items-center px-5 py-2.5 bg-neutral-950/85 hover:bg-neutral-900 text-white hover:text-accent-gold rounded-full border border-white/15 hover:border-accent-gold/60 transition-all duration-300 font-medium text-xs sm:text-sm backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] group hover:shadow-[0_8px_24px_rgba(186,15,22,0.35)] cursor-pointer hover:scale-105"
        >
          <span className="tracking-wide">Back to Home</span>
        </button>
      </motion.div>

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36">
        
        {/* Coach Showcase Card */}
        <motion.div
          key={coach.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-neutral-950/75 border border-white/10 p-6 sm:p-10 lg:p-14 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.7)] overflow-hidden transition-all duration-500 hover:border-white/20"
        >
          {/* Ambient Glow behind card */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent-gold/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-maroon/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
            
            {/* Coach Photo Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/15 group shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:border-accent-gold/50 transition-all duration-500">
                <img
                  src={coach.profile}
                  alt={coach.name}
                  onError={safeImage}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80 pointer-events-none" />

                {/* Role Pill overlay without icon */}
                <div className="absolute bottom-4 left-4 right-4 bg-neutral-900/90 border border-white/10 group-hover:border-accent-gold/40 backdrop-blur-md px-4 py-2.5 rounded-xl text-center transition-all duration-300">
                  <span className="text-xs font-bold text-accent-gold uppercase tracking-wider block">
                    {coach.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Coach Details Column */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              
              {/* Badge without icon */}
              <div className="px-4 py-1.5 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs font-semibold tracking-wider uppercase mb-4">
                Instructor Spotlight
              </div>

              {/* Coach Name */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
                {coach.name}
              </h1>

              {/* Gold Divider Line */}
              <div className="w-16 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mb-6 mx-auto lg:mx-0" />

              {/* Bio with MagicText scroll reveal */}
              <div className="w-full mb-8">
                <MagicText
                  text={coach.bio}
                  className="justify-center lg:justify-start text-white/85 text-base sm:text-lg leading-relaxed font-light"
                  offset={["start 0.9", "start 0.6"]}
                />
              </div>

              {/* Action Buttons */}
              {coach.youtubeUrl && (
                <div className="mt-2">
                  <a
                    href={coach.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-accent-gold hover:bg-red-600 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(186,15,22,0.4)] hover:shadow-[0_0_30px_rgba(186,15,22,0.7)] cursor-pointer hover:scale-105 active:scale-95"
                  >
                    <span>Watch Training Videos</span>
                  </a>
                </div>
              )}
            </div>

          </div>
        </motion.div>

        {/* Other Instructors Quick Switcher */}
        <div className="mt-16 sm:mt-20">
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              Meet Our Other <span className="text-accent-gold">Instructors</span>
            </h3>
            <p className="text-sm text-white/60 mt-1 font-light">Select a coach to view their profile</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {coaches.map((c) => {
              const isActive = c.id === coach.id;
              return (
                <Link
                  key={c.id}
                  to={`/coach/${c.id}`}
                  className={`relative group rounded-3xl p-5 sm:p-6 border transition-all duration-500 ease-out flex flex-col items-center text-center cursor-pointer overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-b from-accent-gold/20 to-neutral-950/90 border-accent-gold shadow-[0_0_35px_rgba(186,15,22,0.45)] scale-[1.03] -translate-y-1.5"
                      : "bg-neutral-950/70 border-white/10 hover:border-accent-gold/70 hover:bg-gradient-to-b hover:from-neutral-900/90 hover:to-neutral-950 hover:-translate-y-2.5 hover:scale-[1.04] hover:shadow-[0_20px_40px_rgba(186,15,22,0.35)]"
                  }`}
                >
                  {/* Subtle top ambient glow on hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Avatar with glow ring */}
                  <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-4 border-2 transition-all duration-500 shadow-lg ${
                    isActive
                      ? "border-accent-gold ring-4 ring-accent-gold/30 scale-105"
                      : "border-white/20 group-hover:border-accent-gold group-hover:ring-4 group-hover:ring-accent-gold/30 group-hover:scale-110"
                  }`}>
                    <img
                      src={c.profile}
                      alt={c.name}
                      onError={safeImage}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Coach Name */}
                  <h4 className={`text-sm sm:text-base font-bold transition-colors duration-300 line-clamp-1 ${
                    isActive ? "text-accent-gold" : "text-white group-hover:text-accent-gold"
                  }`}>
                    {c.name}
                  </h4>

                  {/* Coach Role */}
                  <p className="text-xs text-white/60 group-hover:text-white/80 mt-1 line-clamp-1 font-medium tracking-wide transition-colors duration-300">
                    {c.role}
                  </p>

                  {/* Active / Hover accent dot indicator */}
                  <div className={`mt-3 h-1 rounded-full transition-all duration-500 ${
                    isActive
                      ? "w-8 bg-accent-gold shadow-[0_0_8px_#ba0f16]"
                      : "w-0 group-hover:w-8 bg-accent-gold/80"
                  }`} />
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CoachProfile;
