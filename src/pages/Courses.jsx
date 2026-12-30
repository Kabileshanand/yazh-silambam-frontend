import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import NeuralNoise from '../components/NeuralNoise';
import CourseArtwork from '../components/CourseArtwork';

const courseCards = [
  {
    id: 'offline-course',
    label: 'In person',
    title: 'Offline course',
    description: 'Train face to face at the academy with experienced coaches, from your first stick technique to full sessions.',
    images: [
      '/courses/Martial%20Arts%20Athlete%20in%20Dynamic%20Stance.png',
      '/courses/Silambam%20Athlete%20in%20Midair%20Stance.png',
    ],
  },
  {
    id: 'online-course',
    label: 'Online',
    title: 'Online course',
    description: 'Learn the footwork, staff work and discipline of Silambam from home, wherever you are.',
    images: [
      '/courses/Silambam%20Warrior%20in%20Dynamic%20Pose.png',
      '/courses/Silambam%20Warrior%20with%20Spear.png',
    ],
  },
];

const Courses = () => (
  <main className="relative min-h-screen overflow-hidden text-white" style={{ background: 'transparent' }}>
    <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />
    <div className="pointer-events-none fixed inset-0 z-0 bg-black/70 backdrop-blur-[1px]" />

    <section className="relative z-10 px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ perspective: '800px' }}
        >
          <img
            src="/logo.png"
            alt="Yazh Silambam Academy"
            className="mx-auto mb-8 h-20 w-20 cursor-pointer object-contain transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] hover:[transform:rotateY(360deg)] sm:h-24 sm:w-24"
          />
        </motion.div>
        <motion.h1
          className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Courses <span className="text-accent-gold">and</span> programs
        </motion.h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
          Traditional Tamil martial art for kids, youth, women and adults. Choose how you want to train with us.
        </p>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 text-left md:grid-cols-2">
          {courseCards.map(({ id, label, title, description, images }, index) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.12, duration: 0.6 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-colors hover:border-accent-gold/50"
            >
              <CourseArtwork images={images} label={label} className="relative h-52 sm:h-60" />
              <div className="p-5 sm:p-6">
                <h2 className="text-xl font-bold text-white">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/55">{description}</p>
                <Link to={`/courses/${id === 'offline-course' ? 'offline' : 'online'}`} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent-gold px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-gold-dark">
                  View {label.toLowerCase()} course <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

  </main>
);

export default Courses;
