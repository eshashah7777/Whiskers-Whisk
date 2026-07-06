/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

interface Doodle {
  id: number;
  char: string;
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
}

const DOODLE_TYPES = ['🐱', '🍒', '🎀', '♡', '☁️', '✨', '🌸', '🐾'];

export default function FloatingDoodles() {
  const [doodles, setDoodles] = useState<Doodle[]>([]);

  useEffect(() => {
    // Generate a set of stable background doodles
    const initialDoodles: Doodle[] = [
      { id: 1, char: '🍒', left: '5%', top: '15%', size: 'text-2xl', delay: '0s', duration: '8s' },
      { id: 2, char: '🎀', left: '92%', top: '12%', size: 'text-3xl', delay: '1s', duration: '10s' },
      { id: 3, char: '☁️', left: '8%', top: '45%', size: 'text-4xl', delay: '2s', duration: '12s' },
      { id: 4, char: '✨', left: '88%', top: '35%', size: 'text-xl', delay: '0.5s', duration: '6s' },
      { id: 5, char: '🌸', left: '12%', top: '75%', size: 'text-2xl', delay: '3s', duration: '9s' },
      { id: 6, char: '🐾', left: '94%', top: '65%', size: 'text-xl', delay: '1.5s', duration: '7s' },
      { id: 7, char: '♡', left: '85%', top: '85%', size: 'text-3xl', delay: '2.5s', duration: '11s' },
      { id: 8, char: '🐱', left: '3%', top: '90%', size: 'text-2xl', delay: '4s', duration: '14s' },
      { id: 9, char: '✨', left: '48%', top: '8%', size: 'text-lg', delay: '0.2s', duration: '5s' },
      { id: 10, char: '🌸', left: '80%', top: '55%', size: 'text-2xl', delay: '1.8s', duration: '8s' },
    ];
    setDoodles(initialDoodles);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
      <style>{`
        @keyframes cozyFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }
        .cozy-float-item {
          animation: cozyFloat ease-in-out infinite alternate;
        }
      `}</style>
      {doodles.map((doodle) => (
        <div
          key={doodle.id}
          className={`absolute ${doodle.size} cozy-float-item opacity-35 filter drop-shadow-sm`}
          style={{
            left: doodle.left,
            top: doodle.top,
            animationDelay: doodle.delay,
            animationDuration: doodle.duration,
          }}
        >
          <span className="font-accent text-dusty-rose/60 font-medium select-none">
            {doodle.char}
          </span>
        </div>
      ))}
    </div>
  );
}
