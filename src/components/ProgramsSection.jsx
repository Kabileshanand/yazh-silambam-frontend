import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { programs } from '../data/programs';

const ProgramsSection = ({ courseType = 'offline' }) => (
  <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8">
    <motion.header
      className="mx-auto max-w-3xl text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
    >
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-gold">Our programs</p>
      <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">Three levels, one path</h2>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
        Start at the beginning and move up as your stance, stick work and discipline grow.
      </p>
    </motion.header>

    <div className="mt-16 space-y-20">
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
              <h3 className="text-3xl font-extrabold sm:text-4xl">{program.level} program</h3>
              <p className="mt-2 text-sm text-white/55 sm:text-base">{program.description}</p>
            </div>
            <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-accent-gold">
              {program.courses.length} {program.courses.length === 1 ? 'course' : 'courses'}
            </span>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {program.courses.map((course, courseIndex) => (
              <motion.article
                key={course.name}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="group relative flex min-h-[360px] flex-col rounded-2xl border border-white/10 bg-neutral-950/80 p-6 shadow-[0_15px_45px_rgba(0,0,0,0.35)] transition-colors hover:border-accent-gold/60"
              >
                <div className="-mx-2 -mt-2 mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#f5f0e5]">
                  <img
                    src={course.image}
                    alt={`${course.name} program`}
                    className="h-36 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">{program.level}</span>
                <span className="absolute right-5 top-5 rounded-lg bg-accent-gold px-3 py-1.5 text-xs font-bold text-white">
                  #{courseIndex + 1}
                </span>
                <h4 className="mt-5 max-w-[85%] text-xl font-bold text-white sm:text-2xl">{course.name}</h4>
                <Link
                  to={`/training-programs/${courseType}/${course.id}`}
                  className="group/link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-gold"
                >
                  View course <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.section>
      ))}
    </div>
  </section>
);

export default ProgramsSection;
