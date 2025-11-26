/**
 * BackgroundParticles Component (React Island) 🏝️
 * 
 * Adds magical floating particles to the background.
 * Creates an extraordinary, premium feel.
 * 
 * This component:
 * - Renders floating gradient orbs
 * - Animates with smooth motion
 * - Stays in background (z-index management)
 * - Fully customizable
 */

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export default function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate random particles
    const generateParticles = () => {
      const colors = [
        'rgba(139, 92, 246, 0.4)',   // Purple
        'rgba(236, 72, 153, 0.4)',   // Pink
        'rgba(59, 130, 246, 0.4)',   // Blue
        'rgba(16, 185, 129, 0.3)',   // Green
        'rgba(251, 146, 60, 0.3)',   // Orange
      ];

      const newParticles: Particle[] = [];
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 300 + 100,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <>
      {/* Inject the animation keyframes into the document */}
      <style>
        {`
          @keyframes floatParticle {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0.7;
            }
            25% {
              transform: translate(10%, -15%) scale(1.1);
              opacity: 0.5;
            }
            50% {
              transform: translate(-5%, -25%) scale(0.9);
              opacity: 0.8;
            }
            75% {
              transform: translate(-15%, -10%) scale(1.05);
              opacity: 0.6;
            }
          }
        `}
      </style>

      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: particle.color,
              animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}