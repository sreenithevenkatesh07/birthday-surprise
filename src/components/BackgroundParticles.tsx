/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  type: 'heart' | 'sparkle' | 'star';
  color: string;
  rotation: number;
  rotationSpeed: number;
  glow: boolean;
}

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const cursorTrailRef = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial background particles
    const romanticColors = [
      'rgba(255, 75, 114, 0.5)',  // Rose Pink
      'rgba(255, 182, 193, 0.6)', // Blush
      'rgba(255, 105, 180, 0.4)', // Hot Pink
      'rgba(218, 165, 32, 0.4)',  // Muted Gold
      'rgba(147, 112, 219, 0.4)', // Medium Purple
    ];

    const spawnAmbientParticle = (yPos = Math.random() * window.innerHeight) => {
      const size = Math.random() * 12 + 6;
      const typeRand = Math.random();
      let type: 'heart' | 'sparkle' | 'star' = 'heart';
      if (typeRand > 0.7) type = 'star';
      else if (typeRand > 0.4) type = 'sparkle';

      return {
        x: Math.random() * window.innerWidth,
        y: yPos,
        size,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        fadeSpeed: 0.0005,
        type,
        color: romanticColors[Math.floor(Math.random() * romanticColors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        glow: Math.random() > 0.7,
      };
    };

    // Populate particles
    for (let i = 0; i < 40; i++) {
      particlesRef.current.push(spawnAmbientParticle());
    }

    // Helper to draw a heart
    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(x, y + topCurveHeight);
      // Top left curve
      c.bezierCurveTo(
        x - size / 2, y - topCurveHeight,
        x - size, y + topCurveHeight,
        x, y + size
      );
      // Top right curve
      c.bezierCurveTo(
        x + size, y + topCurveHeight,
        x + size / 2, y - topCurveHeight,
        x, y + topCurveHeight
      );
      c.closePath();
      c.fill();
    };

    // Helper to draw a four-pointed sparkle
    const drawSparkle = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      c.moveTo(x, y - size);
      c.quadraticCurveTo(x, y, x + size, y);
      c.quadraticCurveTo(x, y, x, y + size);
      c.quadraticCurveTo(x, y, x - size, y);
      c.quadraticCurveTo(x, y, x, y - size);
      c.closePath();
      c.fill();
    };

    // Helper to draw a 5-pointed star
    const drawStar = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      for (let i = 0; i < 5; i++) {
        c.lineTo(
          x + Math.cos(((18 + i * 72) * Math.PI) / 180) * size,
          y - Math.sin(((18 + i * 72) * Math.PI) / 180) * size
        );
        c.lineTo(
          x + Math.cos(((54 + i * 72) * Math.PI) / 180) * (size / 2.5),
          y - Math.sin(((54 + i * 72) * Math.PI) / 180) * (size / 2.5)
        );
      }
      c.closePath();
      c.fill();
    };

    // Animation Loop
    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Process and render particles
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Apply movement
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        // If the particle is out of screen or faded, reset it to the bottom
        if (p.y < -30 || p.x < -30 || p.x > canvas.width + 30) {
          particles[i] = spawnAmbientParticle(canvas.height + 20);
          continue;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.glow) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = p.color;
        }

        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === 'heart') {
          drawHeart(ctx, 0, -p.size / 2, p.size);
        } else if (p.type === 'sparkle') {
          drawSparkle(ctx, 0, 0, p.size / 1.5);
        } else {
          drawStar(ctx, 0, 0, p.size / 1.5);
        }

        ctx.restore();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Mouse interactive cursor trail handler
    const handleMouseMove = (e: MouseEvent) => {
      // Spawn 1 cursor trail particle every move, with high speed and quick fade
      const trailColors = [
        'rgba(255, 50, 100, 0.8)', // bright rose
        'rgba(255, 100, 150, 0.7)', // medium pink
        'rgba(255, 215, 0, 0.8)',   // bright gold
      ];

      const size = Math.random() * 10 + 4;
      const type = Math.random() > 0.4 ? 'heart' : 'sparkle';

      const cursorParticle: Particle = {
        x: e.clientX,
        y: e.clientY,
        size,
        speedY: -(Math.random() * 1.5 + 0.8), // float up faster
        speedX: (Math.random() - 0.5) * 1.5,
        opacity: 0.9,
        fadeSpeed: 0.015, // quick fade
        type: type as any,
        color: trailColors[Math.floor(Math.random() * trailColors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        glow: true,
      };

      // Add to particle array and remove oldest if too large to prevent lag
      if (particlesRef.current.length < 120) {
        particlesRef.current.push(cursorParticle);
      } else {
        // Find an ambient particle to replace, or replace the oldest
        particlesRef.current.shift();
        particlesRef.current.push(cursorParticle);
      }
    };

    // Mobile touch cursor trail support
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const trailColors = ['rgba(255, 50, 100, 0.8)', 'rgba(255, 215, 0, 0.8)'];
      const size = Math.random() * 8 + 4;
      
      const cursorParticle: Particle = {
        x: touch.clientX,
        y: touch.clientY,
        size,
        speedY: -(Math.random() * 1.5 + 0.8),
        speedX: (Math.random() - 0.5) * 1.5,
        opacity: 0.9,
        fadeSpeed: 0.015,
        type: Math.random() > 0.5 ? 'heart' : 'sparkle',
        color: trailColors[Math.floor(Math.random() * trailColors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        glow: true,
      };

      if (particlesRef.current.length < 120) {
        particlesRef.current.push(cursorParticle);
      } else {
        particlesRef.current.shift();
        particlesRef.current.push(cursorParticle);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
