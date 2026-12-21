'use client';

import React, { useEffect, useRef, useState } from 'react';

const MESSAGES = [
  'WHOA, SLOW DOWN DUDE.',
  'CHILL! YOU’RE SCROLLING TOO FAST.',
  'HEY SPEED RACER — READ MY HOOKS.',
];

export default function ScrollSpeedToast() {
  const [visible, setVisible] = useState(false);
  const [msg, setMsg] = useState(MESSAGES[0]);
  const lastYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const cooldownRef = useRef(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    lastTimeRef.current = Date.now();

    const onScroll = () => {
      const now = Date.now();
      const y = window.scrollY;
      const dt = now - lastTimeRef.current;

      if (dt > 60) {
        const speed = Math.abs(y - lastYRef.current) / (dt / 1000); // px/sec
        lastYRef.current = y;
        lastTimeRef.current = now;

        if (speed > 2600 && now - cooldownRef.current > 6500) {
          cooldownRef.current = now;
          setMsg(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
          setVisible(true);
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          hideTimerRef.current = setTimeout(() => setVisible(false), 2600);
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[120] bg-[#181818] text-[#f3f3e9] border-2 border-[#d91c1c] shadow-[6px_6px_0px_#d91c1c] px-5 py-2.5 text-center pointer-events-none"
    >
      <div className="font-[var(--font-anton)] text-xl sm:text-2xl uppercase tracking-wide text-[#d91c1c]">
        {msg}
      </div>
      <div className="font-[var(--font-space-mono)] text-[10px] uppercase tracking-widest opacity-80">
        don’t miss the good stuff.
      </div>
    </div>
  );
}
