import { useRef, useState } from 'react';
import { ArrowDown, Download, Compass, ScrollText, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PORTFOLIO_ASSETS, portfolioData } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumeDownload';
import { SafeImage } from './SafeImage';

const DRIFTING_LEAVES = [
  { left: '8%', size: 14, duration: '19s', delay: '0s', tint: '#E86A28' },
  { left: '26%', size: 12, duration: '24s', delay: '4s', tint: '#3F8F5F' },
  { left: '48%', size: 15, duration: '21s', delay: '8s', tint: '#F58549' },
  { left: '68%', size: 11, duration: '26s', delay: '2s', tint: '#C83E3B' },
  { left: '84%', size: 13, duration: '22s', delay: '11s', tint: '#E86A28' },
];

const RISING_EMBERS = [
  { left: '16%', duration: '13s', delay: '1s' },
  { left: '38%', duration: '16s', delay: '5s' },
  { left: '62%', duration: '14s', delay: '2.5s' },
  { left: '78%', duration: '17s', delay: '7s' },
  { left: '91%', duration: '15s', delay: '3.5s' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.07]);

  const handleDownloadResume = () => {
    triggerResumeDownload();
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 2600);
  };

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const { personal } = portfolioData;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-24 pb-16 sm:pt-20"
    >
      {/* Parallax Hidden Leaf Twilight Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <SafeImage
          src={PORTFOLIO_ASSETS.heroVillage}
          alt="Twilight landscape inspired by a serene hidden mountain village nestled in pine forests"
          fallbackTitle="Hidden Leaf Twilight"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />

        {/* Measured multi-directional contrast scrims for WCAG AA legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090C]/92 via-[#08090C]/72 to-[#08090C]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/55" />

        {/* Subtle drifting twilight mist band */}
        <div className="animate-mist-glide absolute inset-x-[-10%] top-[18%] h-[36vh] rounded-full bg-gradient-to-r from-transparent via-[#E86A28]/8 to-transparent blur-3xl" />
      </motion.div>

      {/* Subtle Floating Leaf & Ember Particles (Compositor-only) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {DRIFTING_LEAVES.map((leaf, index) => (
          <svg
            key={`leaf-${index}`}
            viewBox="0 0 24 24"
            style={{
              left: leaf.left,
              width: leaf.size,
              height: leaf.size,
              ['--duration' as string]: leaf.duration,
              ['--delay' as string]: leaf.delay,
            }}
            className="animate-leaf-drift absolute -top-8 opacity-0"
            fill={leaf.tint}
          >
            <path d="M12 2C16.5 6 20 11 18 17C16 20.5 11.5 22 7 20C5 15 6.5 7.5 12 2Z" opacity="0.72" />
          </svg>
        ))}

        {RISING_EMBERS.map((ember, index) => (
          <span
            key={`ember-${index}`}
            style={{
              left: ember.left,
              ['--duration' as string]: ember.duration,
              ['--delay' as string]: ember.delay,
            }}
            className="animate-ember-rise absolute bottom-8 h-1.5 w-1.5 rounded-full bg-[#F58549]/80 opacity-0 blur-[0.5px]"
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-5 sm:px-6 md:px-10">
        <div className="max-w-3xl">
          {/* Clean unboxed availability status kicker — no pulsing dot or pill box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#E86A28] sm:text-sm"
          >
            <span className="h-px w-8 bg-[#E86A28]" aria-hidden="true" />
            <span>{personal.availabilityStatus}</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span className="text-[#A1A6B3]">{personal.location}</span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-base font-medium tracking-[0.14em] text-[#F4F1EA]/90 sm:mt-6 sm:text-xl"
          >
            {personal.greeting}
          </motion.p>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-display text-[clamp(2rem,5.2vw,4.35rem)] font-bold leading-[1.08] tracking-tight text-[#F4F1EA]"
          >
            {personal.headline}
          </motion.h1>

          {/* Professional Identity Line */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold tracking-wide text-[#F58549] sm:text-base"
          >
            {personal.identityRoles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-3">
                <span>{role}</span>
                {idx < personal.identityRoles.length - 1 && (
                  <span className="text-white/30" aria-hidden="true">|</span>
                )}
              </span>
            ))}
          </motion.p>

          {/* Concise Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#D8D6CF] sm:mt-6 sm:text-[17px]"
          >
            {personal.introduction}
          </motion.p>

          {/* CTA Actions: Single dominant primary CTA + 2 balanced secondary actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('journey')}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#E86A28] px-6 py-3 text-sm font-semibold text-[#08090C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F58549] sm:w-auto"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Explore My Journey</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('missions')}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/20 bg-[#101218]/75 px-5 py-3 text-sm font-semibold text-[#F4F1EA] backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#E86A28]/70 hover:bg-[#151821] sm:w-auto"
            >
              <ScrollText className="h-4 w-4 text-[#E86A28]" aria-hidden="true" />
              <span>View My Missions</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/15 bg-transparent px-5 py-3 text-sm font-medium text-[#D8D6CF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:text-[#F4F1EA] sm:w-auto"
            >
              {downloadedNotice ? (
                <>
                  <Check className="h-4 w-4 text-[#3F8F5F]" aria-hidden="true" />
                  <span>Resume Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Thematic Quote Strip below Hero Copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-14 border-t border-white/10 pt-6"
          >
            <p className="max-w-xl text-sm italic leading-relaxed text-[#A1A6B3]">
              “{personal.centralQuestion}”
            </p>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollTo('journey')}
        aria-label="Scroll to Shinobi Journey section"
        className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-wide text-[#A1A6B3] transition-colors hover:text-[#F4F1EA] md:inline-flex"
      >
        <span>Scroll to Explore</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#E86A28]" aria-hidden="true" />
      </button>
    </section>
  );
}
