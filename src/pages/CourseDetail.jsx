import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MapPin, Video } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NeuralNoise from '../components/NeuralNoise';
import CourseArtwork from '../components/CourseArtwork';

const courseDetails = {
  offline: {
    eyebrow: 'Offline course',
    title: 'Train in person at the academy',
    description: 'The traditional way: hands-on guidance, a shared training ground and coaches who correct every movement. Build strong foundations and progress with a supportive group.',
    images: [
      '/courses/Martial%20Arts%20Athlete%20in%20Dynamic%20Stance.png',
      '/courses/Silambam%20Athlete%20in%20Midair%20Stance.png',
    ],
    icon: MapPin,
    highlights: [
      'Beginner training in stick techniques, footwork and defensive movements',
      'Physical conditioning for strength, flexibility and endurance',
      'Open to kids, youth, women and adults',
      'Guidance from experienced coaches, step by step',
    ],
    trainingPath: '/training-programs/offline',
  },
  online: {
    eyebrow: 'Online course',
    title: 'Learn Silambam wherever you are',
    description: 'A flexible way to begin your practice from home. Follow structured lessons, build discipline and keep moving forward with guidance from the academy.',
    images: [
      '/courses/Silambam%20Warrior%20in%20Dynamic%20Pose.png',
      '/courses/Silambam%20Warrior%20with%20Spear.png',
    ],
    icon: Video,
    highlights: [
      'Learn foundational forms with guided video lessons',
      'Practice footwork, mobility and conditioning at home',
      'Flexible learning for busy schedules and remote students',
      'Progress at your own pace with academy guidance',
    ],
    trainingPath: '/training-programs/online',
  },
};

const CourseDetail = () => {
  const { courseType } = useParams();
  const course = courseDetails[courseType] || courseDetails.offline;
  const CourseIcon = course.icon;

  return (
    <main className="relative min-h-screen overflow-hidden text-white" style={{ background: 'transparent' }}>
      <NeuralNoise color={[0.9, 0.1, 0.1]} opacity={0.8} speed={0.0005} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-black/70 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <Link to="/courses" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-accent-gold">
          <ArrowLeft size={17} /> Back to courses
        </Link>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent-gold/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">
              <CourseIcon size={15} /> {course.eyebrow}
            </div>
            <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-6xl">{course.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">{course.description}</p>

            <ul className="mt-8 space-y-5">
              {course.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm text-white/85 sm:text-base">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-gold/15 text-accent-gold">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to={course.trainingPath} className="group inline-flex items-center gap-2 rounded-lg bg-accent-gold px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-gold-dark">
                Explore training <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                state={{
                  prefilledMessage: `Hi, I'm interested in joining the ${course.eyebrow.split(' ')[0]} Silambam Course. Please share the schedule, fees, and enrollment details.`,
                  scrollToForm: true,
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-accent-gold bg-accent-gold/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-gold"
              >
                Join Now <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-[0_20px_70px_rgba(0,0,0,0.55)]"
          >
            <CourseArtwork images={course.images} label={course.eyebrow} className="aspect-[4/3] w-full" />
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default CourseDetail;
