'use client';

import React, { useEffect, useState } from 'react';

const WORDS = ['CREATOR', 'SPEAKER', 'STORYTELLER', 'CHUTZPAH'];

export default function ZinePreloader() {
  const [idx, setIdx] = useState(0);
  const [lifting, setLifting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setIdx((i) => (i + 1) % WORDS.length);
    }, 260);
    const liftTimer = setTimeout(() => setLifting(true), 1200);
    const doneTimer = setTimeout(() => setDone(true), 1900);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <span className="font-[var(--font-space-mono)] text-xs uppercase tracking-[0.35em] text-[#f3f3e9]/60 mb-3">
        MEET SACHIN PRADHAN
      </span>
      <div className="font-[var(--font-anton)] text-6xl sm:text-8xl md:text-9xl uppercase tracking-tight text-[#d91c1c]">
        {WORDS[idx]}
      </div>
    </div>
  );
}
