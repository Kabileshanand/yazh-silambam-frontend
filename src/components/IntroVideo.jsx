import React, { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'yazh-silambam-intro-complete';

function isIntroEnabled() {
  return import.meta.env.VITE_INTRO_VIDEO_ENABLED === 'true';
}

function shouldSkipFromStorage() {
  try {
    return !!sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

export default function IntroVideo() {
  const videoSrc = import.meta.env.VITE_INTRO_VIDEO_SRC || '/videos/intro.mp4';
  const poster = import.meta.env.VITE_INTRO_VIDEO_POSTER || '';
  const muted = import.meta.env.VITE_INTRO_VIDEO_MUTED !== 'false';

  const [status, setStatus] = useState(() => {
    if (!isIntroEnabled() || shouldSkipFromStorage()) return 'hidden';
    return 'visible';
  });

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore private mode */
    }
    setStatus((s) => (s === 'hidden' ? 'hidden' : 'exiting'));
    window.setTimeout(() => setStatus('hidden'), 650);
  }, []);

  useEffect(() => {
    if (status === 'hidden') return undefined;

    document.body.style.overflow = 'hidden';
    return () => {
      // Always restore scrollability
      document.body.style.overflow = '';
    };
  }, [status]);

  useEffect(() => {
    if (status !== 'visible') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const skipIfReduced = () => {
      if (mq.matches) dismiss();
    };
    skipIfReduced();
    mq.addEventListener('change', skipIfReduced);
    return () => mq.removeEventListener('change', skipIfReduced);
  }, [status, dismiss]);

  if (status === 'hidden') return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-[#050505] transition-opacity duration-[550ms] ease-out ${status === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      role="presentation"
    >
      <video
        className="w-full h-full object-cover"
        src={videoSrc}
        poster={poster || undefined}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onEnded={dismiss}
        onError={dismiss}
      />

      <button
        type="button"
        className="absolute bottom-4 right-4 md:bottom-8 md:right-8 px-4 py-2 rounded-full border border-white/40 bg-black/35 text-white/90 text-[10px] tracking-widest uppercase cursor-pointer backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/60"
        onClick={dismiss}
      >
        Skip
      </button>
    </div>
  );
}
