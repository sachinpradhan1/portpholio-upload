'use client';

import React, { useEffect, useRef, useState } from 'react';

interface InkDot {
  id: number;
  x: number;
  y: number;
}

export default function ZineCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [inks, setInks] = useState<InkDot[]>([]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorZone) {
        const type = cursorZone.getAttribute('data-cursor');
        if (type === 'play') setLabel('PLAY');
        else if (type === 'flip') setLabel('FLIP');
        else if (type === 'doit') setLabel('DO IT');
        else if (type === 'drag') setLabel('DRAG');
        else setLabel(type?.toUpperCase() || null);
      } else {
        setLabel(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setInks((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setInks((prev) => prev.filter((dot) => dot.id !== id));
      }, 750);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onClick, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onClick);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  return (
    <>
      {/* Fading crimson ink click splatters */}
      {inks.map((dot) => (
        <span
          key={dot.id}
          aria-hidden="true"
          style={{ left: dot.x, top: dot.y }}
          className="pointer-events-none fixed z-[9998] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d91c1c]/45 animate-ink-fade hidden md:block"
        />
      ))}

      {/* Reactive bug / pill cursor */}
      {visible && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[9999] select-none transition-[opacity,transform] duration-75 ease-out hidden md:block"
        >
          {label ? (
            <span className="inline-block rounded-full bg-[#d91c1c] text-[#f3f3e9] border-2 border-[#181818] px-3 py-1 font-[var(--font-space-mono)] text-[10px] font-bold tracking-widest shadow-[3px_3px_0px_#181818]">
              {label}
            </span>
          ) : (
            <span className="text-xl leading-none drop-shadow-sm">🐞</span>
          )}
        </div>
      )}
    </>
  );
}
