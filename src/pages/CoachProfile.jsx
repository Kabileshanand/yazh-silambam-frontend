import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { coaches } from "../data/coaches";

const CoachProfile = () => {
  const { id } = useParams();
  const coach = coaches.find((c) => c.id === parseInt(id)) || coaches[0];

  const safeImage = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1507005911827-430973e27004?auto=format&fit=crop&q=80&w=600";
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 md:p-12 overflow-x-hidden pt-28">
      <Link to="/" state={{ scrollTo: 'meet-our-coaches' }} className="absolute top-28 left-6 md:left-16 flex items-center gap-2 text-white/60 hover:text-gold font-medium transition-all z-50">
        <ArrowLeft size={20} />
        <span>Back to Home</span>
      </Link>

      <div className="w-full max-w-5xl mt-12 md:mt-20 relative z-10">
        {/* Desktop layout */}
        <div className="hidden md:flex items-center relative">
          {/* Avatar Area */}
          <motion.div
            className="w-[450px] h-[450px] rounded-3xl overflow-hidden flex-shrink-0 bg-neutral-900 shadow-2xl z-10 border border-white/10"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={coach.profile}
              alt={coach.name}
              className="w-full h-full object-contain bg-black"
              onError={safeImage}
            />
          </motion.div>

          {/* Info Card */}
          <motion.div
            className="bg-neutral-950/90 border border-white/10 rounded-3xl p-10 -ml-20 z-20 flex-1 shadow-2xl backdrop-blur-md relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">{coach.name}</h1>
              <p className="text-sm font-bold text-gold tracking-widest uppercase">{coach.role}</p>
            </div>

            <p className="text-lg text-white/80 leading-relaxed font-light">
              {coach.bio}
            </p>
          </motion.div>
        </div>

        {/* Mobile layout */}
        <div className="flex md:hidden flex-col items-center text-center p-4">
          <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden bg-neutral-900 shadow-xl mb-8 border border-white/10">
            <img
              src={coach.profile}
              alt={coach.name}
              className="w-full h-full object-contain bg-black"
              onError={safeImage}
            />
          </div>

          <div className="flex flex-col items-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">{coach.name}</h1>
            <p className="text-xs font-bold text-gold tracking-widest uppercase mb-6">{coach.role}</p>
            <p className="text-base text-white/80 leading-relaxed font-light px-2">{coach.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachProfile;
