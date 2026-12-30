import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NeuralNoise from '../components/NeuralNoise';

const programs = [
  {
    level: 'Beginner',
    description: 'Foundational stances, grips, footwork and basic stick rotations',
    courses: ['Suvadu Murai', 'Guru Vanakkam', 'Basic Stick Handling', 'Foundation Conditioning'],
  },
  {
    level: 'Intermediate',
    description: 'Dynamic combinations, rhythm drills and controlled sparring forms',
    courses: ['Kutthu Varisai', 'Nadu Kambu Varisai', 'Pidi Murai'],
  },
  {
    level: 'Expert',
    description: 'Master-level weaponry, advanced sequences and lineage techniques',
    courses: ['Advanced Weaponry', 'Thee Silambam'],
  },
];

const TrainingPrograms = () => {
  const { courseType } = useParams();
  const courseLabel = courseType === 'online' ? 'Online' : 'In-person';

  return (
    <main className="relative min-h-screen overflow-hidden text-white" style={{ background: 'transparent' }}>
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-black/75 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <Link
          to={`/courses/${courseType || 'offline'}`}
          className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-accent-gold"
        >
          <ArrowLeft size={17} /> Back to {courseLabel.toLowerCase()} course
        </Link>

        <motion.header
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-gold">Our programs</p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">Three levels, one path</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
            Start at the beginning and move up as your stance, stick work and discipline grow.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            {courseLabel} training pathway
          </p>
        </motion.header>

        <div className="mt-20 space-y-20">
          {programs.map((program, programIndex) => (
            <motion.section
              key={program.level}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: programIndex * 0.05 }}
            >
              <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-3xl font-extrabold sm:text-4xl">{program.level} program</h2>
                  <p className="mt-2 text-sm text-white/55 sm:text-base">{program.description}</p>
                </div>
                <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-accent-gold">
                  {program.courses.length} {program.courses.length === 1 ? 'course' : 'courses'}
                </span>
              </div>

              <div className={`mt-7 grid gap-5 ${program.courses.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : program.courses.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {program.courses.map((course, courseIndex) => (
                  <motion.article
                    key={course}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="group relative min-h-56 rounded-2xl border border-white/10 bg-neutral-950/80 p-6 shadow-[0_15px_45px_rgba(0,0,0,0.35)] transition-colors hover:border-accent-gold/60"
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">{program.level}</span>
                    <span className="absolute right-5 top-5 rounded-lg bg-accent-gold px-3 py-1.5 text-xs font-bold text-white">
                      #{courseIndex + 1}
                    </span>
                    <h3 className="mt-5 max-w-[85%] text-xl font-bold text-white sm:text-2xl">{course}</h3>
                    <Link
                      to={`/courses/${courseType || 'offline'}`}
                      className="group/link absolute bottom-6 left-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-gold"
                    >
                      View course <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default TrainingPrograms;
