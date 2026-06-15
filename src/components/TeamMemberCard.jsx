import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
export default function TeamMemberCard({
  position = 'left',
  jobPosition = 'Coach',
  name = 'Coach Name',
  imageUrl = '',
  description = '',
  className,
  onNavigate,
}) {
  const isPositionRight = position === 'right';
  const nameParts = name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative my-12 mx-auto flex flex-col justify-center w-full max-w-[1000px] px-6 md:px-4 lg:w-[95%] lg:px-0 lg:my-8 group', className)}
    >
      {/* jobPosition label */}
      <motion.div
        initial={{ opacity: 0, x: isPositionRight ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <p className={cn('mb-3 text-[0.7rem] font-medium tracking-[0.3em] text-white/50 uppercase', isPositionRight ? 'text-right' : 'text-left')}>
          {jobPosition}
        </p>
      </motion.div>

      <div className={cn('flex flex-col lg:flex-row items-stretch lg:items-center gap-6 lg:gap-0', isPositionRight && 'lg:flex-row-reverse')}>
        {/* Portrait image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[400px] w-full lg:w-[300px] flex-shrink-0 overflow-hidden rounded-[4px]"
        >
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </motion.div>

        {/* Info block */}
        <motion.div
          initial={{ opacity: 0, x: isPositionRight ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "relative z-10 flex flex-col gap-10 flex-1 min-w-0 w-full mt-6 lg:mt-0",
            isPositionRight ? "lg:mr-[-1.5rem] lg:pl-12" : "lg:ml-8 lg:pr-12"
          )}
        >
          {/* Display name */}
          <div className="name-wrapper">
            <p className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.6rem] leading-tight font-extralight tracking-tight text-white break-words">
              {firstName} <span className="font-semibold">{lastName}</span>
            </p>
          </div>

          {/* Details row */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Circular CTA */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNavigate}
              className="flex h-16 w-16 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 transition-all duration-300 bg-transparent hover:border-accent-gold hover:bg-accent-gold group/cta shadow-md"
            >
              <ArrowRight
                size={22}
                className={cn(
                  'transition-all duration-300 text-white/60 group-hover/cta:text-white', 
                  isPositionRight ? 'rotate-360 group-hover/cta:rotate-[315deg]' : 'rotate-180 group-hover/cta:rotate-[135deg]'
                )}
              />
            </motion.div>

            {/* Bio copy */}
            <div className="max-w-full sm:max-w-[380px]">
              <p className="text-sm leading-relaxed text-white/70 line-clamp-3 whitespace-pre-line text-left">
                {description}
              </p>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 mt-4 min-h-[34px] px-4 py-2 rounded-full border border-white/20 text-white/80 text-[0.72rem] font-bold tracking-wider uppercase cursor-pointer backdrop-blur-md shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:border-accent-gold/40 hover:bg-accent-gold/20 hover:shadow-[0_0_15px_rgba(186,15,22,0.3)] group-hover:border-accent-gold/30"
                onClick={onNavigate}
              >
                <span>Read more</span>
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
