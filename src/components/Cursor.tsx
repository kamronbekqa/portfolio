'use client';

import { useEffect, useRef } from 'react';

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cursorRef.current || !cursorRingRef.current) return;

      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;

      cursorRingRef.current.animate(
        [
          { left: `${e.clientX}px`, top: `${e.clientY}px` },
        ],
        {
          duration: 100,
          fill: 'forwards',
        }
      );
    };

    const handleMouseDown = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'scale(0.8)';
      }
    };

    const handleMouseUp = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'scale(1)';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-4 h-4 bg-neon rounded-full pointer-events-none z-cursor transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 shadow-glow-sm"
      />
      <div
        ref={cursorRingRef}
        className="fixed w-12 h-12 border border-neon rounded-full pointer-events-none z-cursor transform -translate-x-1/2 -translate-y-1/2 opacity-50"
      />
    </>
  );
}
