import React from 'react';

const NetworkLoader = ({ label = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 z-50" role="status" aria-live="polite">
      <img 
        src="/Buffering.png" 
        alt="Loading" 
        className="w-16 h-16 object-contain animate-loader-pulse mb-4" 
      />
      <p className="text-white/70 text-sm font-medium tracking-wider">{label}</p>
    </div>
  );
};

export default NetworkLoader;
