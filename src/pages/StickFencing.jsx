import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParallaxFeatureList } from '../components/ParallaxFeatureSection';
import NeuralNoise from '../components/NeuralNoise';
import { MagicText } from '../components/ui/MagicText';

const coreTechniques = [
  {
    title: 'Nadu Kambu Varisai',
    desc: 'Nadu Kambu Varisai is the core spinning technique where the stick rotates from its center (middle grip). Practitioners perform continuous circles and figures with high speed and control. It develops wrist strength, coordination, fluidity, and the foundational rhythm needed for advanced spins and combat transitions.',
    image: '/images/stick-fencing/Nadu Kambu.jpg',
  },
  {
    title: 'Nedung Kambu Varisai',
    desc: 'Nedung Kambu Varisai involves spinning the staff from about 3/4 length (off-center grip toward one end). This creates wider, more dynamic arcs and faster rotations. It trains advanced control, balance, and power generation for longer-range strikes and defensive sweeps.',
    image: '/images/stick-fencing/Nedung Kambu.jpg',
  },
  {
    title: 'Kadai Kambu Varisai',
    desc: 'Kadai Kambu Varisai focuses on spinning from the bottom/end of the stick (grip near one tip). It produces tight, rapid spins ideal for close-quarters defense and quick counters. This method enhances grip strength, precision, and the ability to transition seamlessly between spins and thrusts.',
    image: '/images/stick-fencing/Kadai Kambu.jpg',
  },
  {
    title: 'Rettai Kambu Varisai',
    desc: 'Rettai Kambu Varisai teaches dual-stick handling and spinning (two short or medium staffs). It doubles offensive and defensive options, allowing simultaneous blocks and attacks. Practitioners learn coordination between both hands, creating complex patterns for superior combat versatility.',
    image: '/images/stick-fencing/Rettai Kambu.jpg',
  },
  {
    title: 'Thee Silambam',
    desc: 'Thee Silambam (Fire Silambam) is an advanced, spectacular demonstration form using staffs with fire tips or flaming ends. It combines spinning, strikes, and flows with fire for visual impact and cultural performances. It demands exceptional skill, focus, timing, and safety awareness.',
    image: '/images/stick-fencing/Thee Silambam.jpg',
  },
  {
    title: 'Sparring',
    desc: 'Sparring (or free combat practice) applies all stick techniques in controlled fighting. Students engage in realistic exchanges with protective gear, focusing on timing, distance, strategy, and respect. It bridges forms to real application, building confidence, adaptability, and sportsmanship.',
    image: '/images/stick-fencing/Sparing.jpg',
  },
];

const alangara = [
  {
    title: 'Ribbon Stick',
    desc: 'Ribbon Stick involves tying colorful ribbons to the top and bottom of the staff, then spinning it in intricate patterns. The ribbons create beautiful visual trails, enhancing spectacle during performances. It highlights grace, rhythm, and precision while showcasing Tamil artistic tradition.',
    image: '/images/stick-fencing/Ribbon Stick.jpg',
  },
  {
    title: 'Padal',
    desc: 'Padal, or Star Silambam, is a high-skill freestyle technique with rapid, continuous rotations forming star-like patterns. The staff moves in multi-directional orbits at high speed, requiring exceptional wrist dexterity, timing, and body control for mesmerizing displays.',
    image: '/images/stick-fencing/Padal.jpg',
  },
  {
    title: 'Poo Pandhu',
    desc: 'Poo Pandhu is a specialized advanced form similar to Padal, using a ball (or weighted object) tied by rope to the staff end. Spinning creates flower-like or orbiting motions with added momentum. It trains balance, centrifugal force control, and artistic flair for performances.',
    image: '/images/stick-fencing/Poo Pandhu.jpg',
  },
  {
    title: 'Tharasu',
    desc: 'Tharasu is an advanced balance-focused technique emphasizing equilibrium during complex spins and poses. Practitioners hold extended positions or perform one-legged spins while maintaining perfect control. It builds core strength, concentration, and mastery over body dynamics.',
    image: '/images/stick-fencing/Tharasu.jpg',
  },
];

const StickFencing = () => {
  return (
    <div className="relative min-h-screen text-white overflow-hidden pb-24" style={{ position: 'relative', background: 'transparent' }}>
      {/* Background canvas */}
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.65} speed={0.0005} />
      
      {/* Dark overlay for optimal readability */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-[1px] pointer-events-none z-0" />

      {/* Floating Sticky Back to Home Button that travels with scroll */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="fixed top-24 left-4 sm:left-6 md:left-10 z-50"
      >
        <Link
          to="/"
          state={{ scrollTo: 'what-we-provide' }}
          className="inline-flex items-center px-5 py-2.5 bg-neutral-950/85 hover:bg-neutral-900 text-white hover:text-accent-gold rounded-full border border-white/15 hover:border-accent-gold/60 transition-all duration-300 font-medium text-xs sm:text-sm backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] group hover:shadow-[0_8px_24px_rgba(186,15,22,0.35)] hover:scale-105"
        >
          <span className="tracking-wide">Back to Home</span>
        </Link>
      </motion.div>

      {/* Hero Section */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-gold/15 border border-accent-gold/30 text-accent-gold text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4">
            <span>Staff Combat & Precision</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Stick Fencing
          </h1>

          {/* Gold Accent Divider */}
          <motion.div
            className="h-1 bg-accent-gold rounded-full w-24 mx-auto mb-8"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <div className="max-w-3xl mx-auto mb-4">
            <MagicText
              text="Stick Fencing is the heart of Silambam, centered on the bamboo staff. It builds razor-sharp precision, speed, rhythm, and 360° defense through spinning, striking, and dynamic sparring forms."
              className="text-white/90 text-lg sm:text-xl lg:text-2xl font-light leading-relaxed"
            />
          </div>
        </motion.div>

        {/* Section 1: Core Silambam */}
        <div className="mt-16 text-center">
          <div className="inline-block mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Silambam <span className="text-accent-gold">Core</span>
            </h2>
            <div className="w-16 h-0.5 bg-accent-gold mx-auto mt-2 rounded-full" />
          </div>
          <div className="text-left">
            <ParallaxFeatureList items={coreTechniques} startIndex={0} />
          </div>
        </div>

        {/* Section 2: Alangara Silambam */}
        <div className="mt-24 text-center">
          <div className="inline-block mb-4">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-white/80 text-xs uppercase tracking-wider mb-2 font-medium">
              <span>Decorative & Performance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Alangara <span className="text-accent-gold">Silambam</span>
            </h2>
            <div className="w-16 h-0.5 bg-accent-gold mx-auto mt-2 rounded-full" />
          </div>
          <div className="max-w-2xl mx-auto mb-10">
            <MagicText
              text="Alangara Silambam emphasizes aesthetic, rhythmic, and flowing displays engineered for exhibitions and cultural spectacles."
              className="text-white/80 text-base sm:text-lg font-light leading-relaxed"
            />
          </div>
          <div className="text-left">
            <ParallaxFeatureList items={alangara} startIndex={coreTechniques.length} />
          </div>
        </div>

        {/* Next page navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <Link
            to="/weaponry-training"
            aria-label="Go to Weaponry Training"
            className="group inline-flex items-center gap-3 rounded-full border border-accent-gold/50 bg-neutral-950/80 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-accent-gold hover:bg-accent-gold/15 hover:text-accent-gold"
          >
            <span>Next: Weaponry Training</span>
            <ArrowRight
              size={20}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default StickFencing;
