'use client';

import React, { useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { playShutter } from '@/lib/sfx';

export default function ScriptToScreen() {
  const [flipped, setFlipped] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFlip = () => {
    playShutter();
    setFlipped((prev) => {
      const next = !prev;
      const vid = videoRef.current;
      if (vid) {
        if (next) {
          vid.currentTime = 0;
          vid.muted = false;
          vid.play().catch(() => {
            vid.muted = true;
            vid.play().catch(() => {});
          });
        } else {
          vid.pause();
        }
      }
      return next;
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-24 md:mt-32">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3 mb-8">
        <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase">
          SCRIPT → SCREEN
        </h3>
        <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
          CLICK CARD TO FLIP
        </span>
      </div>

      <div
        className="relative mx-auto w-full max-w-xl"
        style={{ perspective: '1200px' }}
      >
        <div
          onClick={handleFlip}
          data-cursor="flip"
          className="relative w-full min-h-[420px] sm:min-h-[460px] transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* FRONT: Messy Raw Script Notes */}
          <div
            className="absolute inset-0 border-2 border-[#181818] bg-[#fffef7] text-[#181818] p-6 sm:p-8 shadow-[10px_10px_0px_#d91c1c] flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div>
              <div className="flex items-center justify-between border-b border-dashed border-[#181818]/30 pb-3">
                <span className="font-[var(--font-space-mono)] text-[11px] uppercase tracking-widest text-[#d91c1c] font-bold">
                  NOTES.APP / DRAFT v4
                </span>
                <span className="font-[var(--font-space-mono)] text-[10px] uppercase bg-[#181818] text-[#f3f3e9] px-2 py-0.5">
                  RAW
                </span>
              </div>

              <div className="mt-6 space-y-4 font-[var(--font-caveat)] text-2xl sm:text-3xl leading-snug">
                <p className="line-through decoration-[#d91c1c] decoration-4 opacity-50">
                  “Hey guys, today I’m going to share 3 tips for speaking...”
                </p>
                <p className="text-[#d91c1c] font-bold -rotate-1">
                  ↳ BORING. Delete this. Start with the punch.
                </p>
                <p>
                  “Nobody remembers the script. They remember{' '}
                  <span className="underline decoration-[#d91c1c] decoration-2">
                    how you made them feel
                  </span>{' '}
                  in the first 3 seconds.”
                </p>
                <p className="text-lg font-[var(--font-space-mono)] text-[#181818]/65 pt-2">
                  [ CUT TIGHT · PAUSE 0.4s · ZOOM ON EYES · DROP MUSIC ]
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-dashed border-[#181818]/30 font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
              <span>TAP TO SEE FINAL CUT</span>
              <RotateCw className="h-4 w-4" />
            </div>
          </div>

          {/* BACK: Finished Reel */}
          <div
            className="absolute inset-0 border-2 border-[#181818] bg-[#141414] p-4 shadow-[10px_10px_0px_#d91c1c] flex flex-col justify-between"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="relative flex-1 overflow-hidden bg-black">
              <video
                ref={videoRef}
                src="/videos/upload_5.mp4"
                loop
                playsInline
                preload="auto"
                className="w-full h-full max-h-[360px] object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#d91c1c] text-[#f3f3e9] px-2.5 py-0.5 font-[var(--font-space-mono)] text-[10px] uppercase tracking-wider">
                FINAL CUT
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between font-[var(--font-space-mono)] text-xs uppercase text-[#f3f3e9]">
              <span>60-SECOND STORY (FEATURE)</span>
              <span className="text-[#d91c1c] flex items-center gap-1">
                BACK TO SCRIPT <RotateCw className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
