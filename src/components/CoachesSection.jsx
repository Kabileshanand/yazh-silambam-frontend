import React from 'react';
import { useNavigate } from 'react-router-dom';
import { coaches } from '../data/coaches';
import TeamMemberCard from './TeamMemberCard';
import { motion } from 'framer-motion';

const coachPreviews = {
  "Karthikeyan Kannan": "Achievement-forward 20+ years of Silambam mastery, 8 years of coaching, and two National Medals for Tamil Nadu. Head Coach Karthikeyan shapes skilled, disciplined practitioners rooted in Tamil martial tradition",
  "Manoj Sakthi Viswanathan": "Partnering with the head coach to deliver elite-level Silambam training, he brings 15 years of weapon combat expertise to every sequence and drill.",
  "Kabilesh Premanand": "A state-level Silambam practitioner and former SNS Academy coach, Kabilesh P is celebrated for turning bare-hand technique and self-defense into an art form.",
  "Bavishya Srinivasan": "A national-level competitor with 10+ years of practice and multiple district and state titles, Bavishya S blends traditional forms with performance-style Silambam to inspire a new generation of women in the art."
};

export default function CoachesSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20" id="meet-our-coaches">
      <div className="container">
        <div className="text-center mb-16">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Meet Our <span className="text-accent-gold">Coaches</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-gold to-accent-gold/30 rounded-full mx-auto mt-2" />
        </div>

        <div className="flex flex-col gap-8">
          {coaches.map((coach, index) => (
            <TeamMemberCard
              key={coach.id}
              position={index % 2 === 0 ? 'left' : 'right'}
              jobPosition={coach.role}
              name={coach.name}
              imageUrl={coach.profile}
              description={coachPreviews[coach.name] || coachPreview}
              onNavigate={() => navigate(`/coach/${coach.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
