'use client';

import React, { useRef, useState } from 'react';
import { playStamp } from '@/lib/sfx';

interface StickerData {
  id: string;
  label: string;
  sub?: string;
  initialX: number;
  initialY: number;
  rotate: number;
  style: 'wax' | 'sticky' | 'laurel';
}

const INITIAL_STICKERS: StickerData[] = [
  {
    id: 'wax',
    label: 'APPROVED',
    sub: 'DON VITO',
    initialX: -20,
    initialY: -24,
    rotate: -12,
    style: 'wax',
  },
  {
    id: 'sticky',
    label: 'yes, i also edit.',
    initialX: 20,
    initialY: 16,
    rotate: 7,
    style: 'sticky',
  },
  {
    id: 'laurel',
    label: 'CHISELED',
    sub: 'EST. 2026',
    initialX: -12,
    initialY: 22,
    rotate: -6,
    style: 'laurel',
  },
];

function DraggableItem({ sticker }: { sticker: StickerData }) {
  const [pos, setPos] = useState({ x: sticker.initialX, y: sticker.initialY });
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ px: 0, py: 0, ox: 0, oy: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      px: e.clientX,
      py: e.clientY,
      ox: pos.x,
      oy: pos.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPos({
      x: startRef.current.ox + (e.clientX - startRef.current.px),
      y: startRef.current.oy + (e.clientY - startRef.current.py),
    });
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    playStamp();
  };

  const baseClass =
    'select-none touch-none transition-shadow duration-150 ' +
    (dragging ? 'scale-110 z-30 shadow-2xl' : 'z-20');

  return (
    <div
      data-cursor="drag"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${
          dragging ? sticker.rotate + 6 : sticker.rotate
        }deg)`,
      }}
      className={baseClass}
    >
      {sticker.style === 'wax' && (
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#b91c1c] text-[#f3f3e9] border-4 border-[#7f1d1d] shadow-[4px_4px_0px_#181818]">
          <span className="font-[var(--font-anton)] text-[11px] tracking-wider leading-none">
            {sticker.label}
          </span>
          <span className="font-[var(--font-space-mono)] text-[8px] mt-1 opacity-90">
            {sticker.sub}
          </span>
        </div>
      )}

      {sticker.style === 'sticky' && (
        <div className="bg-[#facc15] text-[#181818] px-3.5 py-2.5 border-2 border-[#181818] shadow-[4px_4px_0px_#181818] font-[var(--font-caveat)] text-xl font-bold leading-none whitespace-nowrap">
          {sticker.label}
        </div>
      )}

      {sticker.style === 'laurel' && (
        <div className="bg-[#181818] text-[#f3f3e9] px-3 py-1.5 border-2 border-[#d91c1c] shadow-[4px_4px_0px_#d91c1c] font-[var(--font-space-mono)] text-[10px] font-bold uppercase tracking-widest text-center">
          <div>🏛️ {sticker.label}</div>
          <div className="text-[#d91c1c] text-[8px]">{sticker.sub}</div>
        </div>
      )}
    </div>
  );
}

export default function DraggableStickers() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-6">
      {INITIAL_STICKERS.map((s) => (
        <DraggableItem key={s.id} sticker={s} />
      ))}
    </div>
  );
}
