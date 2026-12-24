/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import ZineCursor from '@/components/ZineCursor';
import ZineNav from '@/components/ZineNav';
import ZinePreloader from '@/components/ZinePreloader';
import DraggableStickers from '@/components/DraggableStickers';
import ScriptToScreen from '@/components/ScriptToScreen';
import RoastHook from '@/components/RoastHook';
import ScrollSpeedToast from '@/components/ScrollSpeedToast';
import { playClick, playMicDrop, playPuneet, playShutter, playStamp, playTick } from '@/lib/sfx';
import { portfolioContent } from './content';

function getYouTubeId(url: string) {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/i
  );
  return match ? match[1] : null;
}

const SERVICES = [
  'PUBLIC SPEAKING',
  'CONTENT CREATION',
  'ON-CAMERA PRESENCE',
  'BRAND COMMUNICATION',
  'SCRIPTWRITING',
];

const FAQS = [
  {
    num: '01',
    q: 'HOW SOON ARE YOU READY TO START?',
    a: 'yesterday. give me a mic, a camera, or a blank doc and we’re rolling.',
  },
  {
    num: '02',
    q: 'WHAT’S YOUR UNFAIR ADVANTAGE?',
    a: 'stage energy meets internet-native storytelling. i don’t read scripts—i make people feel them.',
  },
  {
    num: '03',
    q: 'WHO SHOULD NOT HIRE YOU?',
    a: 'if you want beige corporate fluff or a yes-person who plays it safe, i’m not your guy.',
  },
  {
    num: '04',
    q: 'WHAT’S THE FASTEST WAY TO GET YOUR BEST WORK?',
    a: 'give me the raw truth about your brand, a clear goal, and room to swing big.',
  },
  {
    num: '05',
    q: 'WHAT MAKES YOU DANGEROUS?',
    a: 'obsession + delivery. a good hook gets attention; conviction keeps it.',
  },
  {
    num: '06',
    q: 'WHAT DO YOU STILL SUCK AT?',
    a: 'sitting still or making boring content. if it doesn’t spark a reaction, i’ll tear it up and start over.',
  },
];

export default function Home() {
  // Scroll-linked active service index
  const [activeService, setActiveService] = useState(0);
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Hero Batman video sound state
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroMuted, setHeroMuted] = useState(false);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => {
      // Fallback only if browser blocks unmuted autoplay prior to user gesture
      video.muted = true;
      setHeroMuted(true);
      video.play().catch(() => {});
    });
  }, []);

  const toggleHeroSound = () => {
    if (!heroVideoRef.current) return;
    const next = !heroMuted;
    heroVideoRef.current.muted = next;
    if (!next) {
      heroVideoRef.current.play().catch(() => {});
    }
    setHeroMuted(next);
  };

  // Secondary 1128.mov scroll-autoplay video state
  const secondaryVideoRef = useRef<HTMLVideoElement>(null);
  const secondarySectionRef = useRef<HTMLElement>(null);
  const [secondaryPlaying, setSecondaryPlaying] = useState(true);
  const [secondaryMuted, setSecondaryMuted] = useState(false);

  useEffect(() => {
    const section = secondarySectionRef.current;
    const video = secondaryVideoRef.current;
    if (!section || !video) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && secondaryPlaying) {
            video.play().catch(() => {
              // Fallback to muted if browser blocks unmuted autoplay
              video.muted = true;
              setSecondaryMuted(true);
              video.play().catch(() => {});
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    obs.observe(section);
    return () => obs.disconnect();
  }, [secondaryPlaying]);

  const toggleSecondaryPlay = () => {
    const video = secondaryVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setSecondaryPlaying(true);
    } else {
      video.pause();
      setSecondaryPlaying(false);
    }
  };

  const toggleSecondarySound = () => {
    const video = secondaryVideoRef.current;
    if (!video) return;
    const next = !secondaryMuted;
    video.muted = next;
    setSecondaryMuted(next);
  };

  // Video modal state
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    video: string;
  } | null>(null);

  // Poster lightbox state
  const [activePoster, setActivePoster] = useState<{
    slides: string[];
    index: number;
  } | null>(null);

  // Creative mode & SFX state
  const [godfather, setGodfather] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);

  // Secret 3-click FUCK NORMAL easter egg state
  const [eggClicks, setEggClicks] = useState(0);
  const [eggFlash, setEggFlash] = useState(false);
  const [eggOpen, setEggOpen] = useState(false);

  // Watch My Weakness modal state (plays puneet.mp3)
  const [weaknessOpen, setWeaknessOpen] = useState(false);

  // Global custom click sound (public/sfx/click.mp3)
  useEffect(() => {
    const onGlobalClick = () => {
      playClick();
    };
    window.addEventListener('pointerdown', onGlobalClick, { passive: true });
    return () => window.removeEventListener('pointerdown', onGlobalClick);
  }, []);

  const handleEggClick = () => {
    const next = eggClicks + 1;
    playTick();
    if (next >= 3) {
      setEggClicks(0);
      setEggFlash(true);
      playMicDrop();
      setTimeout(() => setEggFlash(false), 600);
      setEggOpen(true);
    } else {
      setEggClicks(next);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const centerY = window.innerHeight * 0.48;
      let closestIdx = 0;
      let closestDist = Infinity;

      serviceRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - centerY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveService(closestIdx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      id="top"
      data-mode={godfather ? 'godfather' : 'zine'}
      className="relative min-h-screen bg-[#f3f3e9] text-[#181818] paper-grain transition-colors duration-500"
    >
      {godfather && (
        <>
          <div className="godfather-bar top-0" />
          <div className="godfather-bar bottom-0" />
        </>
      )}
      {eggFlash && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[200] bg-[#d91c1c] pointer-events-none animate-red-flash"
        />
      )}
      <ZinePreloader />
      <ZineCursor />
      <ScrollSpeedToast />
      <ZineNav
        godfather={godfather}
        onToggleGodfather={() => setGodfather((g) => !g)}
        sfxOn={sfxOn}
        onToggleSfx={() => setSfxOn((s) => !s)}
      />

      {/* ── SECTION 1: ASYMMETRIC POSTER HERO ── */}
      <section className="relative min-h-screen w-full overflow-hidden px-6 pt-24 pb-12 md:px-12 flex flex-col justify-between">
        {/* Top Row: HELLO */}
        <div className="flex items-start justify-between gap-4 z-10">
          <h1 className="font-[var(--font-anton)] text-[18vw] sm:text-[13vw] md:text-[10.5vw] leading-[0.82] tracking-tight text-[#d91c1c] uppercase select-none">
            HELLO
          </h1>
        </div>

        {/* Center Cutout Video + Hand-drawn Crimson Squiggles */}
        <div className="relative mx-auto my-6 md:my-8 flex items-center justify-center z-10">
          {/* Decorative crimson SVG squiggles */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 460"
            className="pointer-events-none absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] text-[#d91c1c] opacity-85"
            fill="none"
          >
            <path
              d="M28 70 C 10 140, 42 210, 18 290 C 8 330, 32 380, 22 420"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M392 40 C 412 120, 378 200, 402 280 C 412 330, 386 385, 398 430"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Classical laurel / star sparks */}
            <path
              d="M65 36 L72 50 L86 52 L75 62 L78 76 L65 68 L52 76 L55 62 L44 52 L58 50 Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="360" cy="70" r="6" stroke="currentColor" strokeWidth="2.5" />
          </svg>

          <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[26rem] overflow-hidden border-2 border-[#181818] shadow-[10px_10px_0px_#d91c1c] bg-[#181818]">
            <video
              ref={heroVideoRef}
              src="/videos/hero-batman.mp4"
              autoPlay
              loop
              muted={heroMuted}
              playsInline
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={toggleHeroSound}
              aria-label={heroMuted ? 'Unmute Batman video' : 'Mute Batman video'}
              className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#d91c1c] text-[#f3f3e9] px-2.5 py-1 font-[var(--font-space-mono)] text-[10px] uppercase tracking-wider border border-[#181818] hover:scale-105 transition-transform cursor-pointer"
            >
              {heroMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" /> SOUND ON
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" /> PLAYING
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Row: MEET (left) + SACHIN (right) */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 z-10 mt-4 md:mt-6">
          <div className="font-[var(--font-anton)] text-[17vw] sm:text-[12vw] md:text-[10vw] leading-[0.82] tracking-tight text-[#d91c1c] uppercase select-none">
            MEET
          </div>

          <div className="flex flex-col items-start md:items-end">
            <div className="font-[var(--font-anton)] text-[17vw] sm:text-[12vw] md:text-[10vw] leading-[0.82] tracking-tight text-[#d91c1c] uppercase select-none">
              SACHIN
            </div>
            <p className="font-[var(--font-space-mono)] text-[11px] sm:text-xs md:text-sm uppercase tracking-widest text-[#181818] mt-2">
              PUBLIC SPEAKER / CONTENT CREATOR / ON-CAMERA PERSONALITY.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECONDARY FEATURE VIDEO (1128.mov — SCROLL AUTOPLAY + STOP) ── */}
      <section
        ref={secondarySectionRef}
        className="py-16 md:py-24 px-6 md:px-12 max-w-5xl mx-auto"
      >
        <div className="relative border-2 border-[#181818] bg-[#141414] shadow-[10px_10px_0px_#d91c1c] overflow-hidden">
          <video
            ref={secondaryVideoRef}
            src="https://6ubkil30gqhnj8b4.public.blob.vercel-storage.com/1128.mov"
            muted={secondaryMuted}
            playsInline
            className="w-full max-h-[75vh] object-cover bg-black"
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSecondarySound}
              className="flex items-center gap-1.5 bg-[#181818] text-[#f3f3e9] px-3 py-1.5 font-[var(--font-space-mono)] text-xs uppercase tracking-wider border border-[#f3f3e9]/30 hover:bg-[#d91c1c] transition-colors cursor-pointer"
            >
              {secondaryMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" /> SOUND ON
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" /> MUSIC ON
                </>
              )}
            </button>
            <button
              type="button"
              onClick={toggleSecondaryPlay}
              className="flex items-center gap-1.5 bg-[#d91c1c] text-[#f3f3e9] px-3 py-1.5 font-[var(--font-space-mono)] text-xs uppercase tracking-wider border border-[#181818] hover:scale-105 transition-transform cursor-pointer"
            >
              {secondaryPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> STOP
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" /> PLAY
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: HANDWRITTEN GODFATHER PULL QUOTE + GREEK GOD ── */}
      <section className="relative py-24 md:py-36 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 text-center md:text-left">
            <p className="font-[var(--font-caveat)] text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.15] text-[#d91c1c]">
              “i’m gonna make them an offer they can’t refuse — stories they actually feel.”
            </p>
            <p className="mt-6 font-[var(--font-space-mono)] text-xs sm:text-sm uppercase tracking-widest opacity-70">
              — don vito corleone (remixed by sachin)
            </p>
            <DraggableStickers />
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-72 sm:w-80 rotate-2 border-2 border-[#181818] bg-[#8b1111] p-2.5 shadow-[10px_10px_0px_#181818] hover:rotate-0 transition-transform duration-300">
              <img
                src="/jpg/greek-god.jpg"
                alt="Build Yourself — Greek God Statue"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: GURULLY ── */}
      <section
        id="gurully"
        className="relative max-w-7xl mx-auto border-y-2 border-[#181818] py-20 md:py-28 px-6 md:px-12"
      >
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="inline-flex bg-[#d91c1c] px-3 py-1.5 font-[var(--font-space-mono)] text-xs uppercase tracking-wider text-[#fffaf0] font-bold">
                [ CURRENTLY WORKING AT ]
              </p>
              <h2 className="mt-4 font-[var(--font-anton)] text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] tracking-tight">
                {portfolioContent.gurully.brand}
              </h2>
              <p className="mt-4 font-[var(--font-space-mono)] text-sm uppercase tracking-wider text-[#d91c1c] font-bold">
                {portfolioContent.gurully.role}
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#181818]/85 lowercase">
                {portfolioContent.gurully.summary}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {portfolioContent.gurully.channels.map((channel) => (
                <a
                  key={channel.platform}
                  href={channel.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`group flex min-h-52 flex-col border-2 border-[#181818] p-5 shadow-[7px_7px_0px_#181818] transition-transform hover:-translate-y-1 ${
                    channel.platform === "Instagram"
                      ? "bg-[#d91c1c] text-[#fffaf0]"
                      : channel.platform === "YouTube"
                        ? "bg-[#181818] text-[#fffaf0]"
                        : "bg-[#f5efe2] text-[#181818]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center border border-current/30">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 fill-current"
                      >
                        {channel.platform === "Instagram" ? (
                          <>
                            <rect
                              x="3"
                              y="3"
                              width="18"
                              height="18"
                              rx="5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <circle
                              cx="12"
                              cy="12"
                              r="4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <circle cx="17.5" cy="6.5" r="1.25" />
                          </>
                        ) : channel.platform === "YouTube" ? (
                          <>
                            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8Z" />
                            <path d="m9.6 15.6 6.2-3.6-6.2-3.6v7.2Z" fill="#181818" />
                          </>
                        ) : (
                          <path d="M12.04 0C5.51 0 2.03 4.68 2.03 8.53c0 2.35.89 4.45 2.8 5.23.31.13.58.01.67-.34l.27-1.08c.09-.34.06-.46-.2-.75-.55-.65-.9-1.49-.9-2.68 0-3.45 2.58-6.54 6.72-6.54 3.66 0 5.68 2.24 5.68 5.22 0 3.93-1.74 7.25-4.33 7.25-1.43 0-2.5-1.18-2.16-2.63.41-1.73 1.21-3.59 1.21-4.84 0-1.12-.6-2.06-1.83-2.06-1.45 0-2.61 1.5-2.61 3.51 0 1.28.43 2.15.43 2.15l-1.75 7.4c-.52 2.2-.08 4.9-.04 5.17.03.16.23.2.33.08.14-.18 1.95-2.42 2.56-4.55.17-.6.99-3.88.99-3.88.49.94 1.91 1.77 3.43 1.77 4.51 0 7.57-4.11 7.57-9.61C20.87 3.91 17.37 0 12.04 0Z" />
                        )}
                      </svg>
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-none stroke-current stroke-2"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </div>
                  <div className="mt-6">
                    <p className="font-[var(--font-anton)] text-xl sm:text-2xl uppercase leading-tight">
                      {channel.platform}
                    </p>
                    <p className="mt-1 break-words [overflow-wrap:anywhere] font-[var(--font-space-mono)] text-xs font-bold">
                      {channel.handle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-current/75">
                      {channel.note}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: PINNED SERVICES & PITCH SPLIT ── */}
      <section
        id="services"
        className="relative py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (Sticky/Pinned) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-[var(--font-anton)] text-5xl sm:text-6xl md:text-7xl uppercase leading-[0.9] text-[#d91c1c] tracking-tight">
              I’M YOUR PERSON TO GET SH*T DONE
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#181818]/85 lowercase">
              {portfolioContent.about.description1}
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#181818]/85 lowercase">
              {portfolioContent.about.description2}
            </p>

            <div className="mt-8">
              <a
                href="#work"
                className="roll-link font-[var(--font-space-mono)] text-sm sm:text-base font-bold uppercase tracking-wider text-[#d91c1c] border-b-2 border-[#d91c1c] pb-1"
              >
                <span>[ PUT ME TO WORK ]</span>
              </a>
            </div>
          </div>

          {/* Right Column (Scroll-linked blur-to-sharp stack) */}
          <div className="lg:col-span-7 flex flex-col gap-8 md:gap-12 py-4">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeService;
              return (
                <div
                  key={service}
                  ref={(el) => {
                    serviceRefs.current[idx] = el;
                  }}
                  className={`font-[var(--font-anton)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.9] tracking-tight transition-all duration-500 ${
                    isActive
                      ? 'text-[#181818] blur-0 opacity-100 scale-100'
                      : 'text-[#181818]/25 blur-[2.5px] opacity-60 scale-[0.98]'
                  }`}
                >
                  {service}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: SELECTED WORK COLLAGE ── */}
      <section id="work" className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden">
        {/* Giant Background Headline */}
        <div className="max-w-7xl mx-auto text-center mb-16 md:mb-24">
          <h2 className="font-[var(--font-anton)] text-[14vw] sm:text-[11vw] md:text-[9vw] uppercase leading-[0.86] tracking-tight text-[#d91c1c]">
            WORK I’M SUPER PROUD OF.
          </h2>
          <p className="mt-4 font-[var(--font-space-mono)] text-xs sm:text-sm uppercase tracking-widest text-[#181818]/70">
            CLICK ANY REEL TO WATCH • HOVER TO REVEAL COLOR
          </p>
        </div>

        {/* 01 — STORYTELLING */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between border-b-2 border-[#181818] pb-3 mb-10">
            <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase text-[#181818]">
              01 / STORYTELLING
            </h3>
            <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
              HOOKS, NARRATIVE &amp; 1-MIN FEATURE
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioContent.storytellingWorks.map((work, i) => {
              const tilt = i % 2 === 0 ? '-rotate-2' : 'rotate-2';
              return (
                <button
                  key={work.title}
                  type="button"
                  data-cursor="play"
                  onClick={() => {
                    playShutter();
                    setActiveVideo({ title: work.title, video: work.video });
                  }}
                  className={`zine-card group text-left bg-[#8b1111] p-4 border-2 border-[#181818] shadow-[8px_8px_0px_#181818] transition-transform duration-300 hover:rotate-0 hover:-translate-y-2 cursor-pointer ${tilt}`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181818]">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="zine-bw w-full h-full object-cover group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d91c1c] text-[#f3f3e9] shadow-lg">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-[var(--font-space-mono)] text-xs uppercase tracking-wider text-[#f3f3e9]/80">
                      0{i + 1} / STORY
                    </span>
                    <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#f3f3e9] underline decoration-[#f3f3e9]/50">
                      WATCH →
                    </span>
                  </div>
                  <h4 className="mt-1 font-[var(--font-anton)] text-2xl uppercase tracking-tight text-[#f3f3e9]">
                    {work.title}
                  </h4>
                </button>
              );
            })}
          </div>
        </div>

        {/* 02 — THAT'S HOW I EDIT */}
        <div className="max-w-6xl mx-auto mt-24">
          <div className="flex items-baseline justify-between border-b-2 border-[#181818] pb-3 mb-10">
            <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase text-[#181818]">
              02 / THAT’S HOW I EDIT
            </h3>
            <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
              PACING, CUTS &amp; RETENTION
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {portfolioContent.editingWorks.map((work, i) => {
              const tilt = i % 2 === 0 ? 'rotate-1' : '-rotate-2';
              return (
                <button
                  key={work.title}
                  type="button"
                  data-cursor="play"
                  onClick={() => {
                    playShutter();
                    setActiveVideo({ title: work.title, video: work.video });
                  }}
                  className={`zine-card group text-left bg-[#8b1111] p-4 sm:p-5 border-2 border-[#181818] shadow-[8px_8px_0px_#181818] transition-transform duration-300 hover:rotate-0 hover:-translate-y-2 cursor-pointer ${tilt}`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181818]">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="zine-bw w-full h-full object-cover group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d91c1c] text-[#f3f3e9] shadow-lg">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-[var(--font-space-mono)] text-xs uppercase tracking-wider text-[#f3f3e9]/80">
                      0{i + 5} / EDIT
                    </span>
                    <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#f3f3e9] underline decoration-[#f3f3e9]/50">
                      WATCH
                    </span>
                  </div>
                  <h4 className="mt-1 font-[var(--font-anton)] text-2xl sm:text-3xl uppercase tracking-tight text-[#f3f3e9]">
                    {work.title}
                  </h4>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── YOUTUBE SPOTLIGHT ── */}
        {portfolioContent.youtubeVideos.length > 0 && (
          <div className="max-w-5xl mx-auto mt-24 md:mt-32">
            <div className="flex items-baseline justify-between border-b-2 border-[#181818] pb-3 mb-8">
              <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase text-[#181818]">
                ON YOUTUBE
              </h3>
              <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
                LONG-FORM
              </span>
            </div>
            <div className="grid grid-cols-1 gap-10">
              {portfolioContent.youtubeVideos.map((yt) => {
                const ytId = getYouTubeId(yt.url);
                return (
                  <div
                    key={yt.id}
                    className="border-2 border-[#181818] bg-[#181818] p-3 sm:p-4 shadow-[8px_8px_0px_#d91c1c]"
                  >
                    {ytId && (
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        <iframe
                          src={`https://www.youtube.com/embed/${ytId}`}
                          title={yt.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    )}
                    <div className="mt-4 text-[#f3f3e9]">
                      <h4 className="font-[var(--font-anton)] text-2xl sm:text-3xl uppercase">
                        {yt.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#f3f3e9]/75 lowercase">
                        {yt.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── POSTERS & CAROUSELS ── */}
        {portfolioContent.posters.length > 0 && (
          <div className="max-w-6xl mx-auto mt-24 md:mt-32">
            <div className="flex items-baseline justify-between border-b-2 border-[#181818] pb-3 mb-8">
              <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase text-[#181818]">
                POSTERS &amp; CAROUSELS
              </h3>
              <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#d91c1c]">
                CLICK TO FLIP SLIDES
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
              {portfolioContent.posters.map((poster) => (
                <button
                  key={poster.id}
                  type="button"
                  data-cursor="flip"
                  onClick={() => {
                    playShutter();
                    setActivePoster({ slides: poster.slides, index: 0 });
                  }}
                  className="zine-card group relative aspect-[4/5] overflow-hidden border-2 border-[#181818] bg-[#181818] shadow-[5px_5px_0px_#d91c1c] hover:-translate-y-1 transition-transform cursor-pointer"
                >
                  <img
                    src={poster.image}
                    alt={poster.id}
                    className="zine-bw w-full h-full object-cover group-hover:scale-105"
                  />
                  {poster.slides.length > 1 && (
                    <span className="absolute top-2 right-2 bg-[#d91c1c] text-[#f3f3e9] font-[var(--font-space-mono)] text-[10px] px-1.5 py-0.5">
                      1/{poster.slides.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
        {/* ── SCRIPT TO SCREEN FLIP CARD ── */}
        <ScriptToScreen />
      </section>

      {/* ── ROAST YOUR HOOK WIDGET ── */}
      <RoastHook />

      {/* ── SECTION 5: FAQ GRID ── */}
      <section id="faq" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-[var(--font-anton)] text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.88] text-[#d91c1c] tracking-tight">
              BEFORE YOU ASK...
            </h2>
            <button
              type="button"
              data-cursor="doit"
              onClick={() => {
                playPuneet();
                setWeaknessOpen(true);
              }}
              className="mt-8 bg-[#d91c1c] text-[#f3f3e9] border-2 border-[#181818] px-5 py-3 font-[var(--font-space-mono)] text-xs font-bold uppercase tracking-wider shadow-[5px_5px_0px_#181818] hover:-translate-y-1 transition-transform cursor-pointer"
            >
              [ WATCH MY WEAKNESS ]
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {FAQS.map((item) => (
              <div key={item.num} className="border-t border-[#181818]/20 pt-5">
                <span className="font-[var(--font-space-mono)] text-xs font-bold text-[#d91c1c]">
                  {item.num}
                </span>
                <h3 className="mt-2 font-[var(--font-anton)] text-2xl sm:text-3xl uppercase leading-[1.05] text-[#181818]">
                  {item.q}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#181818]/80 lowercase">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FULL-BLEED KINETIC SCRIPT CTA ── */}
      <section id="hire" className="relative py-28 md:py-40 overflow-hidden border-y-2 border-[#181818]">
        <a
          href={portfolioContent.contact.emailLink}
          data-cursor="doit"
          onClick={() => playStamp()}
          className="block group relative"
        >
          {/* Repeating cursive wallpaper */}
          <div
            aria-hidden="true"
            className="select-none pointer-events-none flex flex-col gap-3 opacity-15 -rotate-2 scale-110"
          >
            {Array.from({ length: 6 }).map((_, rowIdx) => (
              <div
                key={rowIdx}
                className="whitespace-nowrap font-[var(--font-caveat)] text-3xl sm:text-4xl font-bold text-[#181818]"
              >
                hire your unfair advantage. &nbsp; hire your unfair advantage. &nbsp; hire your unfair advantage. &nbsp; hire your unfair advantage.
              </div>
            ))}
          </div>

          {/* Oversized crimson marker capitals */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <span className="font-[var(--font-anton)] text-6xl sm:text-8xl md:text-9xl uppercase leading-[0.85] text-[#d91c1c] group-hover:scale-105 transition-transform duration-300">
              HIRE YOUR
            </span>
            <span className="font-[var(--font-anton)] text-6xl sm:text-8xl md:text-9xl uppercase leading-[0.85] text-[#d91c1c] group-hover:scale-105 transition-transform duration-300">
              UNFAIR ADVANTAGE
            </span>
            <span className="mt-5 font-[var(--font-space-mono)] text-xs sm:text-sm uppercase tracking-widest bg-[#181818] text-[#f3f3e9] px-4 py-2">
              {portfolioContent.contact.email}
            </span>
          </div>
        </a>
      </section>

      {/* ── SECTION 7: FOOTER ── */}
      <footer className="relative bg-[#f3f3e9] pt-16 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-end mb-10">
          <a
            href="#top"
            className="font-[var(--font-space-mono)] text-xs sm:text-sm font-bold uppercase text-[#d91c1c] hover:underline"
          >
            [ BACK TO TOP ]
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#181818]/15">
          <div className="md:col-span-6">
            <div className="font-[var(--font-caveat)] text-4xl font-bold text-[#d91c1c]">
              Sachin♥
            </div>
            <p className="mt-2 text-sm text-[#181818]/75 lowercase">
              i’m even better in conversation. say hi at
            </p>
            <div className="mt-5 flex flex-wrap gap-5 font-[var(--font-space-mono)] text-xs uppercase tracking-wider text-[#181818]">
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
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-4 font-[var(--font-space-mono)] text-xs uppercase tracking-wider">
            <a href="#work" className="flex justify-between border-b border-dotted border-[#181818]/30 pb-2 hover:text-[#d91c1c]">
              <span>WORK</span>
              <span className="text-[#d91c1c]">01</span>
            </a>
            <a href="#services" className="flex justify-between border-b border-dotted border-[#181818]/30 pb-2 hover:text-[#d91c1c]">
              <span>CAPABILITIES</span>
              <span className="text-[#d91c1c]">02</span>
            </a>
            <a href="#faq" className="flex justify-between border-b border-dotted border-[#181818]/30 pb-2 hover:text-[#d91c1c]">
              <span>FAQ</span>
              <span className="text-[#d91c1c]">03</span>
            </a>
            <a href="#hire" className="flex justify-between border-b border-dotted border-[#181818]/30 pb-2 hover:text-[#d91c1c]">
              <span>HIRE ME</span>
              <span className="text-[#d91c1c]">04</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-[var(--font-space-mono)] text-[11px] uppercase tracking-widest text-[#181818]/60">
          <span>© 2026 SACHIN PRADHAN, ALL RIGHTS RESERVED.</span>
          <span>HANDMADE WITH 🫀 AND 🧠</span>
        </div>
      </footer>

      {/* ── SECTION 8: BOTTOM CURTAIN EASTER EGG (3-CLICK SECRET) ── */}
      <div className="py-10 overflow-hidden text-center select-none">
        <button
          type="button"
          onClick={handleEggClick}
          data-cursor="doit"
          title="Click 3 times..."
          className="font-[var(--font-anton)] text-[15vw] uppercase leading-none opacity-[0.09] hover:opacity-25 transition-opacity rotate-180 cursor-pointer"
        >
          FUCK NORMAL
        </button>
      </div>

      {/* ── WATCH MY WEAKNESS MODAL (puneet.mp3) ── */}
      {weaknessOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setWeaknessOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-[#141414] text-[#f3f3e9] border-2 border-[#d91c1c] p-8 shadow-[10px_10px_0px_#d91c1c] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-[var(--font-space-mono)] text-xs uppercase tracking-widest text-[#d91c1c] mb-2">
              CAUGHT IN 4K
            </p>
            <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase leading-none mb-4">
              ACHA... HAHAHA!
            </h3>
            <p className="font-[var(--font-caveat)] text-2xl sm:text-3xl text-[#f3f3e9]/90 mb-6">
              “my biggest weakness? i get way too obsessed with making every single frame slap.”
            </p>
            <button
              type="button"
              onClick={() => setWeaknessOpen(false)}
              className="bg-[#d91c1c] text-[#f3f3e9] px-6 py-2.5 font-[var(--font-space-mono)] text-xs uppercase font-bold border border-[#f3f3e9]/30 hover:scale-105 transition-transform cursor-pointer"
            >
              OKAY FAIR
            </button>
          </div>
        </div>
      )}

      {/* ── SECRET EASTER EGG MODAL ── */}
      {eggOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setEggOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-[#141414] text-[#f3f3e9] border-2 border-[#d91c1c] p-8 shadow-[10px_10px_0px_#d91c1c] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-[var(--font-space-mono)] text-xs uppercase tracking-widest text-[#d91c1c] mb-2">
              SECRET UNLOCKED
            </p>
            <h3 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase leading-none mb-4">
              MIC DROP.
            </h3>
            <p className="font-[var(--font-caveat)] text-2xl sm:text-3xl text-[#f3f3e9]/90 mb-6">
              “okay you actually scrolled all the way down and clicked it 3 times. just email me already.”
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={portfolioContent.contact.emailLink}
                onClick={() => playStamp()}
                className="bg-[#d91c1c] text-[#f3f3e9] px-5 py-2.5 font-[var(--font-space-mono)] text-xs uppercase font-bold border border-[#f3f3e9]/30"
              >
                EMAIL SACHIN
              </a>
              <button
                type="button"
                onClick={() => setEggOpen(false)}
                className="bg-transparent text-[#f3f3e9]/80 px-5 py-2.5 font-[var(--font-space-mono)] text-xs uppercase border border-[#f3f3e9]/30 hover:text-[#d91c1c] cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── FLOATING WAX-SEAL ENVELOPE CTA ── */}
      <a
        href={portfolioContent.contact.emailLink}
        data-cursor="doit"
        onClick={() => playStamp()}
        aria-label="hire your unfair advantage — email sachin"
        className="fixed bottom-6 right-6 z-30 animate-float-slow flex h-14 w-16 items-center justify-center rounded-sm bg-[#d91c1c] text-[#f3f3e9] shadow-[4px_4px_0px_#181818] border-2 border-[#181818] hover:scale-110 transition-transform"
      >
        <span className="text-xl">💌</span>
      </a>

      {/* ── POSTER LIGHTBOX MODAL ── */}
      {activePoster && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#141414] border-2 border-[#d91c1c] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-[var(--font-space-mono)] text-xs uppercase text-[#f3f3e9]/80">
                SLIDE {activePoster.index + 1} / {activePoster.slides.length}
              </span>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close poster"
                className="text-[#f3f3e9] hover:text-[#d91c1c]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black">
              <img
                src={activePoster.slides[activePoster.index]}
                alt={`Poster slide ${activePoster.index + 1}`}
                className="max-h-[75vh] w-auto object-contain"
              />

              {activePoster.slides.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() =>
                      setActivePoster((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.slides.length) %
                                prev.slides.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#d91c1c] text-[#f3f3e9] p-2 hover:scale-105"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() =>
                      setActivePoster((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.slides.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#d91c1c] text-[#f3f3e9] p-2 hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── VIDEO MODAL PLAYER ── */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-md bg-[#141414] border-2 border-[#d91c1c] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-[var(--font-anton)] text-xl uppercase text-[#f3f3e9]">
                {activeVideo.title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="text-[#f3f3e9] hover:text-[#d91c1c]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <video
              src={activeVideo.video}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[70vh] bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
