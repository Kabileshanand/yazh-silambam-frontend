import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import NeuralNoise from '../components/NeuralNoise';
import CourseArtwork from '../components/CourseArtwork';
import ProgramsSection from '../components/ProgramsSection';
import MotionButton from '../components/MotionButton';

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

const Courses = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToPrograms) {
      setTimeout(() => {
        document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [location]);

  return (
  <main className="relative min-h-screen overflow-hidden text-white" style={{ background: 'transparent' }}>
    <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />
    <div className="pointer-events-none fixed inset-0 z-0 bg-black/70 backdrop-blur-[1px]" />

    <section className="relative z-10 px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto w-full max-w-[1600px] text-center">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ perspective: '800px' }}
        >
          <img
            src="/logo.png"
            alt="Yazh Silambam Academy"
            className="mx-auto mb-8 h-28 w-28 cursor-pointer object-contain transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] hover:[transform:rotateY(360deg)] sm:h-32 sm:w-32"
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

        <div className="mt-12 grid gap-6 text-left md:grid-cols-2 md:gap-10">
          {courseCards.map(({ id, label, title, description, images }, index) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.12, duration: 0.6 }}
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-colors hover:border-accent-gold/50 md:aspect-[2.55/1] md:grid-cols-2"
            >
              <div className="order-2 flex flex-col justify-center p-5 md:order-2 md:p-8">
                <h2 className="text-xl font-bold text-white md:text-2xl">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/55">{description}</p>
                <div className="mt-5">
                  <MotionButton
                    label="Join Now"
                    to="/contact"
                    state={{
                      prefilledMessage: `Hi, I'm interested in joining the ${label.toLowerCase()} Silambam course. Please share the schedule, fees, and enrollment details.`,
                      scrollToForm: true,
                    }}
                    className="inline-flex"
                  />
                </div>
              </div>
              <CourseArtwork
                images={images}
                label={label}
                reverseImages={id === 'online-course'}
                imageClassName="h-[110%] w-[58%]"
                className="relative order-1 h-56 w-full md:order-1 md:h-full"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <div id="programs">
      <ProgramsSection courseType="offline" />
    </div>

  </main>
  );
};

export default Courses;
