import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NeuralNoise from '../components/NeuralNoise';
import { programs } from '../data/programs';

const ProgramDetail = () => {
  const { courseType, programId } = useParams();
  const programGroup = programs.find((program) => program.courses.some((course) => course.id === programId));
  const course = programGroup?.courses.find((item) => item.id === programId);

  if (!course || !programGroup) {
    return (
      <main className="relative min-h-screen bg-black px-5 pt-40 text-center text-white">
        <p className="text-white/70">Program not found.</p>
        <Link to={`/training-programs/${courseType || 'offline'}`} className="mt-5 inline-flex text-accent-gold">
          Back to programs
        </Link>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden text-white" style={{ background: 'transparent' }}>
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-black/75 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <Link to={`/training-programs/${courseType || 'offline'}`} className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-accent-gold">
          <ArrowLeft size={17} /> Back to programs
        </Link>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent-gold">{programGroup.level} program · Level {course.id}</p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">{course.name}</h1>
          <div className="mx-auto mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#f5f0e5] shadow-[0_20px_70px_rgba(0,0,0,0.55)]">
            <img src={course.image} alt={`${course.name} program`} className="mx-auto max-h-[75vh] w-full object-contain" />
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default ProgramDetail;
