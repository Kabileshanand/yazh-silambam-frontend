import React, { useEffect, useRef } from 'react';

const FireEmbersBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle pool
    const particleCount = Math.min(width < 768 ? 35 : 65, 75);
    const particles = [];

    const colors = [
      { r: 255, g: 75, b: 40 },   // Fiery Orange-Red
      { r: 235, g: 45, b: 30 },   // Crimson Red
      { r: 255, g: 170, b: 60 },  // Warm Gold/Amber
      { r: 255, g: 120, b: 40 },  // Blaze Orange
    ];

    class EmberParticle {
      constructor(isInitial = false) {
        this.reset(isInitial);
      }

      reset(isInitial = false) {
        this.x = Math.random() * width;
        this.y = isInitial ? Math.random() * height : height + 10 + Math.random() * 20;
        this.size = Math.random() * 2.5 + 1.2;
        this.baseSpeedY = Math.random() * 0.7 + 0.35;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.swaySpeed = Math.random() * 0.02 + 0.01;
        this.swayAmp = Math.random() * 1.5 + 0.5;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.maxAlpha = Math.random() * 0.65 + 0.25;
        this.alpha = isInitial ? Math.random() * this.maxAlpha : 0;
        this.life = 0;
        this.maxLife = Math.random() * 300 + 200;
      }

      update() {
        this.life++;
        this.y -= this.baseSpeedY;
        this.x += this.speedX + Math.sin(this.life * this.swaySpeed + this.swayOffset) * (this.swayAmp * 0.5);

        // Fade in and fade out
        const progress = this.life / this.maxLife;
        if (progress < 0.2) {
          this.alpha = (progress / 0.2) * this.maxAlpha;
        } else if (progress > 0.7) {
          this.alpha = ((1 - progress) / 0.3) * this.maxAlpha;
        }

        if (this.y < -10 || this.life >= this.maxLife) {
          this.reset(false);
        }
      }

      draw(context) {
        if (this.alpha <= 0) return;

        context.save();
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        // Glowing particle
        const gradient = context.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 2.2
        );
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha})`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        context.fillStyle = gradient;
        context.fill();
        context.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new EmberParticle(true));
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render all ember sparks
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(ctx);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep atmospheric radial gradient spotlights */}
      <div className="absolute top-1/4 -left-40 w-[550px] h-[550px] rounded-full bg-red-900/15 blur-[140px]" />
      <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] rounded-full bg-primary-maroon/20 blur-[150px]" />
      <div className="absolute bottom-20 left-1/3 w-[450px] h-[450px] rounded-full bg-amber-600/10 blur-[130px]" />

      {/* Subtle sweeping martial motion arcs (SVG) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <path
          d="M-100 200 C 300 100, 600 600, 1400 300"
          stroke="url(#arcGradient1)"
          strokeWidth="1.5"
          strokeDasharray="8 12"
        />
        <path
          d="M200 800 C 700 500, 1000 900, 1600 400"
          stroke="url(#arcGradient2)"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="arcGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ba0f16" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f39c12" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="arcGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#800020" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ba0f16" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating Canvas Embers */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
};

export default FireEmbersBackground;
