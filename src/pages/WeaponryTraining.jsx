import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ParallaxFeatureList } from '../components/ParallaxFeatureSection';
import NeuralNoise from '../components/NeuralNoise';
import { MagicText } from '../components/ui/MagicText';

const weapons = [
  {
    title: 'Aayutha Kambu',
    desc: 'Aayutha Kambu refers to specialized weapon staffs with unique designs and attachments. Varieties include: Vel Kambu (spear-tipped staff for thrusting), Laddu Kambu (weighted ball ends for impact), Chandhiran Suriyan (moon-sun symbolic blades), and Arai Kambu (half-staff hybrids). Each trains specific strikes, spins, and handling for versatile combat.',
    image: '/images/weaponry/Vel Kambu.jpg',
  },
  {
    title: 'Surul',
    desc: 'Surul (Surul Vaal) is a flexible, whip-like sword (coiled blade) used in advanced Silambam. It lashes out with unpredictable, snake-like strikes over distance. Dangerous and precise, it requires expert control to avoid self-injury while delivering fast, whipping attacks and entanglements.',
    image: '/images/weaponry/Surul.jpg',
  },
  {
    title: 'Vaal Veechu',
    desc: 'Vaal Veechu is the art of sword wielding and cutting techniques. It covers single or double sword flows, slashes, parries, and thrusts. Emphasizing fluid motion and precision, it develops lethal edge control, timing, and integration with footwork for battlefield effectiveness.',
    image: '/images/weaponry/Vaal.jpg',
  },
  {
    title: 'Patta Katthi',
    desc: 'Patta Katthi involves broad-bladed sword fighting, focusing on powerful sweeping cuts and heavy strikes. The wide blade allows for strong blocks and devastating chops. It trains raw power, endurance, and tactical use in close-to-medium range combat.',
    image: '/images/weaponry/Patta Katthi.jpg',
  },
  {
    title: 'Sanna Katthi',
    desc: 'Sanna Katthi refers to slim dagger or small knife techniques in Silambam. It specializes in quick, precise stabs, slashes, and close-quarters defense. Ideal for concealed carry and rapid responses, it enhances agility and targeting vital areas.',
    image: '/images/weaponry/Sanna Katthi.jpg',
  },
  {
    title: 'Maan Kombu',
    desc: 'Maan Kombu (deer horns) is a traditional dual-weapon resembling blackbuck antlers. Worn on hands or held, it enables hooking, trapping, and piercing attacks. It combines grappling with sharp strikes, drawing from animal-inspired Tamil combat for unique defense.',
    image: '/images/weaponry/Maan Kombu.jpg',
  },
  {
    title: 'Kendai - Kodari',
    desc: 'Kendai and Kodari are hooked or curved weapons (often sickle-like or axe-headed) for pulling, slashing, and close attacks. They emphasize complex body mechanics, leverage, and weapon trapping to disarm or control opponents in dynamic combat scenarios.',
    image: '/images/weaponry/Kendai Kodari.jpg',
  },
];

const WeaponryTraining = () => {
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
            <span>Ancient Arsenal & Mastery</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            Weaponry Training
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
              text="Advanced levels introduce traditional Tamil weapons beyond the basic staff, drawing from centuries of warrior heritage for deeper combat mastery and artistic expression."
              className="text-white/90 text-lg sm:text-xl lg:text-2xl font-light leading-relaxed"
            />
          </div>
        </motion.div>

        {/* Feature List */}
        <div className="mt-12 sm:mt-16 text-left">
          <ParallaxFeatureList items={weapons} />
        </div>
      </div>
    </div>
  );
};

export default WeaponryTraining;
