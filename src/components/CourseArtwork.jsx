import React from 'react';

const CourseArtwork = ({ images, label, className = '', imageClassName = '', reverseImages = false }) => (
  <div className={`group relative isolate overflow-hidden bg-gradient-to-br from-neutral-950 via-primary-maroon/35 to-black ${className}`}>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(186,15,22,0.28),transparent_58%)]" />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

    <img
      src={reverseImages ? images[1] : images[0]}
      alt={`${label} course training`}
      className={`absolute bottom-0 ${reverseImages ? 'bottom-[13%]' : ''} left-[24%] z-10 h-[96%] w-[48%] -translate-x-1/2 object-contain object-bottom transition-transform duration-700 group-hover:-translate-x-[56%] ${imageClassName}`}
    />
    <img
      src={reverseImages ? images[0] : images[1]}
      alt={`${label} course training`}
      className={`absolute bottom-[12%] left-[76%] z-20 h-[96%] w-[48%] -translate-x-1/2 object-contain object-bottom transition-transform duration-700 group-hover:translate-x-[-42%] ${imageClassName}`}
    />

    <span className="absolute left-4 top-4 z-30 rounded-md bg-accent-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
      {label}
    </span>
  </div>
);

export default CourseArtwork;
