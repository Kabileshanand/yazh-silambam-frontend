import React, { useEffect, useRef } from 'react';

const HeroWave = ({ className = '' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let imageData;
    let data;
    let animationFrameId;
    const scale = 2;
    const startTime = Date.now();

    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      width = Math.max(1, Math.floor(canvas.width / scale));
      height = Math.max(1, Math.floor(canvas.height / scale));
      imageData = ctx.createImageData(width, height);
      data = imageData.data;
    };

    const sinTable = new Float32Array(1024);
    const cosTable = new Float32Array(1024);
    for (let i = 0; i < 1024; i += 1) {
      const angle = (i / 1024) * Math.PI * 2;
      sinTable[i] = Math.sin(angle);
      cosTable[i] = Math.cos(angle);
    }

    const fastSin = (x) => {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return sinTable[index];
    };

    const fastCos = (x) => {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return cosTable[index];
    };

    const render = () => {
      const time = (Date.now() - startTime) * 0.001;

      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const uX = (2 * x - width) / height;
          const uY = (2 * y - height) / height;

          let a = 0;
          let d = 0;

          for (let i = 0; i < 4; i += 1) {
            a += fastCos(i - d + time * 0.5 - a * uX);
            d += fastSin(i * uY + a);
          }

          const wave = (fastSin(a) + fastCos(d)) * 0.5;
          const intensity = 0.3 + 0.4 * wave;
          const baseVal = 0.1 + 0.15 * fastCos(uX + uY + time * 0.3);
          const blueAccent = 0.2 * fastSin(a * 1.5 + time * 0.2);
          const purpleAccent = 0.15 * fastCos(d * 2 + time * 0.1);

          const r = Math.max(0, Math.min(1, baseVal + purpleAccent * 0.8)) * intensity;
          const g = Math.max(0, Math.min(1, baseVal + blueAccent * 0.6)) * intensity;
          const b = Math.max(0, Math.min(1, baseVal + blueAccent * 1.2 + purpleAccent * 0.4)) * intensity;

          const index = (y * width + x) * 4;
          data[index] = r * 255;
          data[index + 1] = g * 255;
          data[index + 2] = b * 255;
          data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);

      animationFrameId = requestAnimationFrame(render);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className={`hero-wave-canvas ${className}`} aria-hidden="true" />;
};

export default HeroWave;
