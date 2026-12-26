import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  Star,
  Award,
  Users,
  Trophy,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Zap,
  TrendingUp,
  Shield,
  Target,
  Dumbbell
} from "lucide-react";
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion";
import { MagicText } from "./ui/MagicText";

export default function AboutUsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const isStatsInView = useInView(statsRef, { once: false, amount: 0.3 });

  // Parallax effect for decorative elements
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -20]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const services = [
    {
      icon: <Target className="w-6 h-6" />,
      secondaryIcon: <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-white opacity-60" />,
      title: "Beginner Training",
      description:
        "Start your Silambam journey with our comprehensive beginner programs. We teach fundamental stick techniques, footwork, and defensive movements that build a strong foundation in this traditional martial art.",
      position: "left",
    },
    {
      icon: <Star className="w-6 h-6" />,
      secondaryIcon: <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-white opacity-60" />,
      title: "Advanced Techniques",
      description:
        "Master complex combat sequences, advanced spinning techniques, and traditional forms that showcase the beauty and power of Silambam at its highest level.",
      position: "left",
    },
    {
      icon: <Dumbbell className="w-6 h-6" />,
      secondaryIcon: <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-white opacity-60" />,
      title: "Physical Conditioning",
      description:
        "Our specialized fitness programs build strength, flexibility, and endurance essential for Silambam practice, ensuring students develop both mind and body discipline.",
      position: "right",
    },
    {
      icon: <Users className="w-6 h-6" />,
      secondaryIcon: <Star className="w-4 h-4 absolute -top-1 -right-1 text-white opacity-60" />,
      title: "Competition Training",
      description:
        "Prepare for tournaments and demonstrations with our focused competition training. Our expert coaching helps students showcase their skills with precision and confidence.",
      position: "right",
    },
  ];

  const stats = [
    { icon: <Users className="w-6 h-6" />, value: 200, label: "Students Trained", suffix: "+" },
    { icon: <Target className="w-6 h-6" />, value: 50, label: "Girls & Women Trained", suffix: "+" },
    { icon: <Trophy className="w-6 h-6" />, value: 30, label: "Achievers", suffix: "+" },
    { icon: <TrendingUp className="w-6 h-6" />, value: 25, label: "Cultural Performances", suffix: "+" },
  ];

  return (
    <section
      id="about-section"
      ref={sectionRef}
      className="w-full py-24 px-4 bg-transparent text-white overflow-hidden relative z-10"
    >
      {/* Decorative background elements */}
      <motion.div
        className="absolute rounded-full pointer-events-none z-0 top-20 left-10 w-64 h-64 bg-red-500/5 blur-[48px]"
        style={{ y: y1, rotate: rotate1 }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none z-0 bottom-20 right-10 w-80 h-80 bg-white/[0.03] blur-[48px]"
        style={{ y: y2, rotate: rotate2 }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none z-0 top-1/2 left-[25%] w-4 h-4 bg-red-500/30"
        animate={{
          y: [0, -15, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none z-0 bottom-1/3 right-[25%] w-6 h-6 bg-white/15"
        animate={{
          y: [0, 20, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div className="flex flex-col items-center mb-6" variants={itemVariants}>
          <motion.span
            className="text-accent-gold font-medium mb-2 flex items-center tracking-wider uppercase text-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            DISCOVER OUR LEGACY
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mx-auto mb-4 text-center block w-fit tracking-tight text-white">
            About <span className="text-accent-gold">Us</span>
          </h2>
          <motion.div
            className="h-1 bg-accent-gold rounded-full w-24 mx-auto"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="max-w-6xl mx-auto mb-16 text-center px-2 sm:px-4">
          <MagicText 
            text="Yazh Silambam Academy is a passionate Silambam academy dedicated to preserving and promoting the ancient Tamil martial art. We are committed to training students in authentic traditional techniques while building discipline, fitness, confidence, and cultural pride. With a team of experienced coaches, we offer structured training for kids, youth, women, and adults. Our focus goes beyond just techniques, we aim to shape strong character and responsible individuals through the rich legacy of Silambam. Whether you seek self-defense, physical fitness, competitive training, or cultural performance, we welcome you to be part of our growing family."
            className="text-white/90 text-base md:text-lg lg:text-xl font-light leading-relaxed"
            offset={["start 0.72", "start 0.38"]}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Left Column */}
          <div className="flex flex-col gap-16">
            {services
              .filter((service) => service.position === "left")
              .map((service, index) => (
                <ServiceItem
                  key={`left-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="left"
                />
              ))}
          </div>

          {/* Center Image */}
          <div className="flex justify-center items-center mb-8 md:mb-0">
            <motion.div className="relative w-full max-w-xs" variants={itemVariants}>
              <motion.div
                className="rounded-full overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] relative aspect-square bg-black border-4 border-accent-gold/30 hover:scale-[1.03] transition-transform duration-300 glass-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <video
                  className="w-full h-full object-cover block"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="/Centreanimation.mp4" type="video/mp4" />
                </video>
              </motion.div>

              {/* Floating accent elements */}
              <motion.div
                className="absolute -top-4 -right-8 w-16 h-16 rounded-full bg-red-500/15 -z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
                style={{ y: y1 }}
              ></motion.div>
              <motion.div
                className="absolute -bottom-6 -left-10 w-20 h-20 rounded-full bg-white/8 -z-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.1 }}
                style={{ y: y2 }}
              ></motion.div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-16">
            {services
              .filter((service) => service.position === "right")
              .map((service, index) => (
                <ServiceItem
                  key={`right-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="right"
                />
              ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          initial="hidden"
          animate={isStatsInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
}

function ServiceItem({ icon, secondaryIcon, title, description, variants, delay, direction }) {
  return (
    <motion.div
      className="flex flex-col cursor-pointer group"
      variants={variants}
      transition={{ delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="flex items-center gap-3 mb-3"
        initial={{ x: direction === "left" ? -20 : 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      >
        <motion.div
          className="text-accent-gold bg-accent-gold/10 p-3 rounded-lg transition-colors duration-300 relative group-hover:bg-accent-gold/20"
          whileHover={{ rotate: [0, -10, 10, -5, 0], transition: { duration: 0.5 } }}
        >
          {icon}
          {secondaryIcon}
        </motion.div>
        <h3 className="text-xl font-medium text-white transition-colors duration-300 group-hover:text-accent-gold">{title}</h3>
      </motion.div>
      <motion.p
        className="text-sm text-white/60 leading-relaxed pl-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.4 }}
      >
        {description}
      </motion.p>
      <motion.div
        className="mt-3 pl-12 flex items-center text-accent-gold text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
      >
        <span className="flex items-center gap-1">
          Learn more <ArrowRight className="w-3 h-3" />
        </span>
      </motion.div>
    </motion.div>
  );
}

function StatCounter({ icon, value, label, suffix, delay }) {
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 10,
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    } else if (!isInView && hasAnimated) {
      springValue.set(0);
      setHasAnimated(false);
    }
  }, [isInView, value, springValue, hasAnimated]);

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  return (
    <motion.div
      className="p-4 sm:p-6 flex flex-col items-center text-center transition-colors duration-300 hover:bg-white/8 glass-card group"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/5 flex items-center justify-center mb-3 sm:mb-4 text-accent-gold transition-colors duration-300 group-hover:bg-accent-gold/15"
        whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
      >
        {icon}
      </motion.div>
      <motion.div ref={countRef} className="text-2xl sm:text-3xl font-bold text-white flex items-center">
        <motion.span>{displayValue}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <p className="text-white/60 text-xs sm:text-sm mt-1">{label}</p>
      <motion.div className="w-10 h-0.5 bg-accent-gold mt-3 transition-[width] duration-300 group-hover:w-16" />
    </motion.div>
  );
}
