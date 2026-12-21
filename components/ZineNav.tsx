/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useRef, useState } from 'react';
import { portfolioContent } from '@/app/content';
import { playTick, setSfxEnabled } from '@/lib/sfx';

interface ZineNavProps {
  godfather: boolean;
  onToggleGodfather: () => void;
  sfxOn: boolean;
  onToggleSfx: () => void;
}

const NAV_LINKS = [
  { label: 'HOME', href: '#top', active: true },
  { label: 'WORK', href: '#work', active: false },
  { label: 'ABOUT', href: '#services', active: false },
  { label: 'FAQ', href: '#faq', active: false },
  { label: 'CONTACT', href: '#hire', active: false },
];

export default function ZineNav({
  godfather,
  onToggleGodfather,
  sfxOn,
  onToggleSfx,
}: ZineNavProps) {
  const [open, setOpen] = useState(false);
  const menuVideoRef = useRef<HTMLVideoElement>(null);

  const closeMenu = () => {
    setOpen(false);
    menuVideoRef.current?.pause();
  };

  const toggleMenu = () => {
    setOpen((prev) => {
      const next = !prev;
      const vid = menuVideoRef.current;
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
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-10 md:py-7 pointer-events-none">
        {/* Hand-drawn script logo */}
        <a
          href="#top"
          className="pointer-events-auto font-[var(--font-caveat)] text-3xl md:text-4xl font-bold text-[#d91c1c] tracking-tight hover:scale-105 transition-transform"
        >
          Sachin<span className="text-xl align-top ml-0.5">♥</span>
        </a>

        {/* Right Controls: Godfather Mode + SFX + Menu */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              onToggleGodfather();
              playTick();
            }}
            className={`px-2.5 py-1.5 font-[var(--font-space-mono)] text-[10px] sm:text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
              godfather
                ? 'bg-[#c9a24b] text-[#0c0c0c] border-[#c9a24b] font-bold'
                : 'bg-[#f3f3e9]/85 text-[#181818] border-[#181818]/40 hover:border-[#d91c1c]'
            }`}
          >
            {godfather ? 'GODFATHER' : 'ZINE'}
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !sfxOn;
              setSfxEnabled(next);
              onToggleSfx();
              if (next) playTick();
            }}
            className="px-2.5 py-1.5 font-[var(--font-space-mono)] text-[10px] sm:text-xs uppercase tracking-wider border border-[#d91c1c]/60 bg-[#f3f3e9]/85 text-[#d91c1c] hover:bg-[#d91c1c] hover:text-[#f3f3e9] transition-colors cursor-pointer"
          >
            SFX: {sfxOn ? 'ON' : 'OFF'}
          </button>

          {/* Minimal 3-line crimson hamburger -> morphs to X inside red-outlined square */}
          <button
            type="button"
            onClick={() => {
              playTick();
              toggleMenu();
            }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
              open ? 'border-2 border-[#d91c1c] bg-[#141414]' : 'bg-transparent'
            }`}
          >
            <span
              className={`block h-[2.5px] w-7 bg-[#d91c1c] transition-all duration-300 ${
                open ? 'translate-y-[8px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-7 bg-[#d91c1c] transition-all duration-300 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-7 bg-[#d91c1c] transition-all duration-300 ${
                open ? '-translate-y-[8px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-screen dark overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#141414] text-[#f3f3e9] transition-all duration-500 flex flex-col justify-between px-6 py-24 md:px-14 md:py-24 ${
          open
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center my-auto max-w-7xl w-full mx-auto">
          {/* Left: Giant stacked cream Impact links */}
          <nav className="md:col-span-7 flex flex-col gap-2 md:gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => playTick()}
                onClick={closeMenu}
                className="group flex items-center gap-4 font-[var(--font-anton)] text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.92] text-[#f3f3e9] hover:text-[#d91c1c] transition-colors"
              >
                {item.active && (
                  <span className="h-3.5 w-3.5 rounded-full bg-[#d91c1c] inline-block shrink-0" />
                )}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right: Editorial video inside menu overlay */}
          <div className="hidden md:flex md:col-span-5 justify-end">
            <div className="relative w-72 h-96 overflow-hidden border-2 border-[#d91c1c]/40 rotate-2 bg-black">
              <video
                ref={menuVideoRef}
                src="/videos/menu-video.mp4"
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#f3f3e9]/15 pt-6 font-[var(--font-space-mono)] text-xs uppercase tracking-widest text-[#f3f3e9]/70">
          <div className="flex flex-wrap gap-6">
            <a
              href={portfolioContent.contact.instagramLink}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d91c1c] transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href={portfolioContent.contact.linkedinLink}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d91c1c] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href={portfolioContent.contact.emailLink}
              className="hover:text-[#d91c1c] transition-colors"
            >
              MAIL
            </a>
            <a
              href={portfolioContent.contact.phoneLink}
              className="hover:text-[#d91c1c] transition-colors"
            >
              PHONE
            </a>
          </div>
          <div>HANDMADE WITH 🫀 AND 🧠</div>
        </div>
      </div>
    </>
  );
}
