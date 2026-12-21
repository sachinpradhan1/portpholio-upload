'use client';

import React, { useState } from 'react';
import { playScratch, playStamp } from '@/lib/sfx';

const REWRITES = [
  (input: string) =>
    `Stop saying "${input}". Say: "Here’s the exact mistake killing your growth — and how we fixed it in 10 seconds."`,
  () =>
    `You don’t need another corporate tagline. You need a hook that grabs someone by the collar before they scroll.`,
  (input: string) =>
    `"${input}" sounds like every other LinkedIn post. Try: "Everyone’s playing it safe. That’s why nobody remembers them."`,
  () =>
    `Rewrite: Start mid-chaos, cut the intro, and make them feel one thing in 3 seconds. No throat-clearing.`,
  () =>
    `Honestly? Too polite. Turn it into a story, drop the buzzwords, and say it like you’d tell a friend at 2 AM.`,
];

export default function RoastHook() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ old: string; fixed: string } | null>(null);
  const [count, setCount] = useState(0);

  const handleRoast = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim() || 'we provide innovative solutions';
    playScratch();
    setTimeout(() => playStamp(), 120);
    const fn = REWRITES[count % REWRITES.length];
    setResult({ old: raw, fixed: fn(raw) });
    setCount((c) => c + 1);
  };

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="border-2 border-[#181818] bg-[#fffef7] text-[#181818] p-6 sm:p-10 shadow-[10px_10px_0px_#d91c1c]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase text-[#d91c1c] leading-none">
            ROAST YOUR HOOK
          </h2>
          <span className="font-[var(--font-space-mono)] text-[10px] sm:text-xs uppercase tracking-widest text-[#181818]/65">
            FREE 3-SECOND FIX
          </span>
        </div>

        <p className="text-sm sm:text-base text-[#181818]/80 lowercase mb-6">
          paste your boring brand tagline or video intro below and watch what happens.
        </p>

        <form onSubmit={handleRoast} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. we provide innovative solutions"
            maxLength={120}
            className="flex-1 border-2 border-[#181818] bg-transparent px-4 py-3 font-[var(--font-space-mono)] text-xs sm:text-sm outline-none focus:border-[#d91c1c] placeholder:text-[#181818]/40"
          />
          <button
            type="submit"
            data-cursor="doit"
            className="bg-[#d91c1c] text-[#f3f3e9] border-2 border-[#181818] px-6 py-3 font-[var(--font-space-mono)] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[4px_4px_0px_#181818] hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            [ FIX IT ]
          </button>
        </form>

        {result && (
          <div className="mt-7 border-t-2 border-dashed border-[#181818]/25 pt-6 space-y-3">
            <p className="font-[var(--font-space-mono)] text-xs sm:text-sm text-[#181818]/50 line-through decoration-[#d91c1c] decoration-2">
              {result.old}
            </p>
            <p className="font-[var(--font-caveat)] text-2xl sm:text-3xl font-bold text-[#d91c1c] leading-snug">
              → {result.fixed}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
