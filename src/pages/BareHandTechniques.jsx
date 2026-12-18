import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParallaxFeatureList } from '../components/ParallaxFeatureSection';
import NeuralNoise from '../components/NeuralNoise';
import { MagicText } from '../components/ui/MagicText';

const techniques = [
  {
    title: 'Suvadu Murai',
    desc: 'Suvadu Murai refers to the fundamental footwork patterns (steps and stances) in Silambam and Adi Murai. It teaches precise, agile movements like forward/backward shifts, circular pivots, and low stances to maintain balance, evade attacks, control distance, and generate power from the ground. Mastering Suvadu builds speed, stability, and tactical positioning essential for all combat.',
    image: '/images/bare-hand/Suvadu Murai.jpg',
  },
  {
    title: 'Kutthu Varisai',
    desc: 'Kutthu Varisai (punch sequences) is the striking series of unarmed Silambam, focusing on rapid punches, elbows, palms, and finger strikes. "Kutthu" means punch/hit, and "Varisai" means sequence. It develops explosive power, timing, blocking, and combinations to overwhelm opponents, often practiced in flowing forms to enhance reflexes and endurance.',
    image: '/images/bare-hand/Kutthu Varisai.jpg',
  },
  {
    title: 'Thattu Varisai',
    desc: 'Thattu Varisai involves blocking and parrying sequences using hands, forearms, and body positioning. It trains defensive reflexes against strikes, teaching how to redirect force, create openings, and counter immediately. This method strengthens coordination, timing, and the ability to defend while setting up attacks.',
    image: '/images/bare-hand/Thattu Varisai.jpg',
  },
  {
    title: 'Guru Vanakkam',
    desc: "Guru Vanakkam (or Sabai Vanakkam) is the traditional salutation and respect. Practitioners bow, touch the ground or staff, and pay homage to the guru, ancestors, and the art. It instills discipline, humility, gratitude, and mental focus, connecting students to Silambam's ancient Tamil heritage.",
    image: '/images/bare-hand/Guruvanakkam.jpg',
  },
  {
    title: 'Adi Murai',
    desc: "Adi Murai (Hitting way) is an ancient Tamil martial art emphasizing precise, lethal strikes to the body's vital points (varmam points). Practitioners train to deliver devastating blows to vulnerable areas such as nerve clusters, joints, and pressure points using fists, elbows, knees, and open-hand techniques. The system incorporates knowledge of human anatomy to maximize damage with minimal effort, making it highly effective for self-defense.",
    image: '/images/bare-hand/Adi Murai.jpg',
  },
  {
    title: 'Pidi Murai',
    desc: 'Pidi Murai (grabbing way) focuses on locks, holds, throws, and grapples. Together, they form practical self-defense against grabs, chokes, or multiple attackers, emphasizing pressure points, joint manipulation, and quick neutralization for real-world protection.',
    image: '/images/bare-hand/Pidi Murai.jpg',
  },
];

const BareHandTechniques = () => {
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
            <span>Unarmed Combat Mastery</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Bare Hand Techniques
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
              text="Bare Hand Techniques (Verum Kai Prayogam) form the foundation of Silambam, building agility, explosive power, and self-defense without weapons. These unarmed disciplines prepare the body for armed combat and real-world protection."
              className="text-white/90 text-lg sm:text-xl lg:text-2xl font-light leading-relaxed"
            />
          </div>
        </motion.div>

        {/* Feature List */}
        <div className="mt-12 sm:mt-16 text-left">
          <ParallaxFeatureList items={techniques} />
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
            to="/stick-fencing"
            aria-label="Go to Stick Fencing"
            className="group inline-flex items-center gap-3 rounded-full border border-accent-gold/50 bg-neutral-950/80 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-accent-gold hover:bg-accent-gold/15 hover:text-accent-gold"
          >
            <span>Next: Stick Fencing</span>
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

export default BareHandTechniques;
