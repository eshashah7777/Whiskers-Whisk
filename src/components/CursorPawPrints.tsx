/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';

interface PawPrint {
  id: number;
  x: number;
  y: number;
  angle: number;
  opacity: number;
}

export default function CursorPawPrints() {
  const [paws, setPaws] = useState<PawPrint[]>([]);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const idCounterRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      const lastPos = lastPosRef.current;
      
      // Calculate distance from last paw print to prevent spamming
      const dist = Math.hypot(x - lastPos.x, y - lastPos.y);
      if (dist < 45) return; // Only spawn every 45px of movement

      // Calculate angle of motion
      const dx = x - lastPos.x;
      const dy = y - lastPos.y;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90; // Add 90 to align upright

      lastPosRef.current = { x, y };

      const pawId = idCounterRef.current++;
      const newPaw: PawPrint = {
        id: pawId,
        x,
        y,
        angle,
        opacity: 0.6,
      };

      setPaws((prev) => [...prev.slice(-12), newPaw]); // Max 12 paws visible at once

      // Slowly fade out and remove
      setTimeout(() => {
        setPaws((prev) =>
          prev.map((p) => (p.id === pawId ? { ...p, opacity: 0 } : p))
        );
      }, 800);

      setTimeout(() => {
        setPaws((prev) => prev.filter((p) => p.id !== pawId));
      }, 1500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none">
      {paws.map((paw) => (
        <div
          key={paw.id}
          className="absolute text-rose-300/40 transition-opacity duration-1000 ease-out"
          style={{
            left: paw.x - 12,
            top: paw.y - 12,
            transform: `rotate(${paw.angle}deg)`,
            opacity: paw.opacity,
          }}
          id={`cursor-paw-${paw.id}`}
        >
          {/* Paw Print SVG Icon */}
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Main Pad */}
            <path d="M12,14c-1.66,0-3,1.34-3,3c0,1.66,1.34,3,3,3s3-1.34,3-3C15,15.34,13.66,14,12,14z" />
            {/* Top-Left Toe */}
            <path d="M7.5,10.5C6.67,10.5,6,11.17,6,12s0.67,1.5,1.5,1.5S9,12.83,9,12S8.33,10.5,7.5,10.5z" />
            {/* Top-Mid-Left Toe */}
            <path d="M10,7.5C9.17,7.5,8.5,8.17,8.5,9S9.17,10.5,10,10.5s1.5-0.67,1.5-1.5S10.83,7.5,10,7.5z" />
            {/* Top-Mid-Right Toe */}
            <path d="M14,7.5C13.17,7.5,12.5,8.17,12.5,9S13.17,10.5,14,10.5s1.5-0.67,1.5-1.5S14.83,7.5,14,7.5z" />
            {/* Top-Right Toe */}
            <path d="M16.5,10.5c-0.83,0-1.5,0.67-1.5,1.5s0.67,1.5,1.5,1.5s1.5-0.67,1.5-1.5S17.33,10.5,16.5,10.5z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
