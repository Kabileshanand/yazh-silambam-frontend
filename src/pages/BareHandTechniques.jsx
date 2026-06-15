import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ParallaxFeatureList } from '../components/ParallaxFeatureSection';
import NeuralNoise from '../components/NeuralNoise';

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
    desc: "Adi Murai )Hitting way) is an ancient Tamil martial art emphasizing precise, lethal strikes to the body's vital points (varmam points). Practitioners train to deliver devastating blows to vulnerable areas such as nerve clusters, joints, and pressure points using fists, elbows, knees, and open-hand techniques. The system incorporates knowledge of human anatomy to maximize damage with minimal effort, making it highly effective for self-defense.",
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
    <div className="relative min-h-screen bg-gray-950 text-white overflow-hidden pb-16" style={{ position: 'relative' }}>
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.6} speed={0.0003} />
      {/* Full-page dark overlay */}
      <div className="fixed inset-0 bg-black/55 pointer-events-none z-0" />

      {/* Sticky floating back button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed top-24 left-16 z-50"
      >
        <Link
          to="/"
          state={{ scrollTo: 'what-we-provide' }}
          className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/10 transition-all font-semibold backdrop-blur-md"
        >
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </Link>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-8" style={{ marginTop: '8rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-6 tracking-tight">Bare Hand Techniques</h1>
          <p className="text-white/70 text-center leading-relaxed text-base max-w-2xl mx-auto mt-4">
            Bare Hand Techniques <span className="text-gold">(Verum Kai Prayogam)</span> form
            the foundation of Silambam, building agility, power, and self-defense without weapons. These
            unarmed methods prepare the body for armed combat and real-world protection.
          </p>
        </motion.div>

        <div style={{ marginTop: '2rem' }}>
          <ParallaxFeatureList items={techniques} />
        </div>
      </div>
    </div>
  );
};

export default BareHandTechniques;
