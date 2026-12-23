'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from './constants';
import type { SectionProps } from './types';

/** Full-screen hero with a rotating photo background. */
export default function HeroSection({
  copy,
  t,
  isBn,
  reduceMotion,
  openInquiry,
}: Pick<SectionProps, 'copy' | 't' | 'isBn' | 'reduceMotion' | 'openInquiry'>) {
  const [heroIndex, setHeroIndex] = useState(0);

  // Automatically rotate the hero images unless reduced motion is preferred.
  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section className="relative flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-slate-950 py-20 text-center text-white sm:py-24 md:min-h-[88vh] md:py-28">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={HERO_IMAGES[heroIndex]}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.035 }}
            animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.09 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: {
                duration: reduceMotion ? 0 : 1.15,
                ease: 'easeInOut',
              },
              scale: {
                duration: reduceMotion ? 0 : 6.5,
                ease: 'linear',
              },
            }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_IMAGES[heroIndex]}
              alt={copy.heroAlt}
              fill
              priority={heroIndex === 0}
              quality={85}
              sizes="100vw"
              className="object-cover object-[center_62%] sm:object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/45 to-slate-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/25 via-transparent to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-4 sm:px-6 md:pt-8">
        <motion.span
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mb-6 inline-flex items-center gap-2 border border-white/20 bg-slate-950/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200 backdrop-blur-sm sm:mb-8 sm:text-xs sm:tracking-[0.28em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          {copy.heroBadge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.1,
          }}
          className="mb-6 max-w-4xl text-4xl font-serif leading-[1.12] tracking-tight text-white drop-shadow-2xl sm:text-5xl md:mb-8 md:text-7xl lg:text-8xl"
        >
          {t.hero.title1}
          <br className="hidden md:block" />
          <span className="mt-1 block font-light italic text-slate-200 md:mt-2">
            {t.hero.title2}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="mb-9 max-w-2xl text-sm font-light leading-7 text-slate-200 sm:text-base sm:leading-8 md:mb-11 md:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.3,
          }}
          className="flex w-full max-w-lg flex-col justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <button
            type="button"
            onClick={() =>
              openInquiry(
                isBn ? 'অবকাশ লেক ভিউ সোসাইটি' : 'Abakash Lake View Society'
              )
            }
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-950 transition duration-300 hover:bg-emerald-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-8 sm:tracking-[0.18em]"
          >
            {copy.heroPrimary}
            <ArrowRight className="h-4 w-4" />
          </button>

          <Link
            href="/gallery"
            className="inline-flex min-h-12 items-center justify-center border border-white/55 bg-slate-950/20 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition duration-300 hover:border-white hover:bg-white/10 sm:px-8 sm:tracking-[0.18em]"
          >
            {copy.heroSecondary}
          </Link>
        </motion.div>

        {/* Hero image indicators */}
        <div
          className="mt-8 flex items-center gap-2.5"
          aria-label={isBn ? 'প্রকল্পের ছবি নির্বাচন করুন' : 'Choose project image'}
        >
          {HERO_IMAGES.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setHeroIndex(index)}
              aria-label={
                isBn
                  ? `প্রকল্পের ছবি ${index + 1} দেখুন`
                  : `Show project image ${index + 1}`
              }
              aria-pressed={heroIndex === index}
              className={`h-1.5 rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                heroIndex === index
                  ? 'w-8 bg-emerald-300'
                  : 'w-2 bg-white/55 hover:bg-white'
              }`}
            />
          ))}
        </div>

        <p className="mt-4 text-[10px] tracking-wide text-white/80 sm:text-xs">
          {copy.heroLocation}
        </p>

        {!reduceMotion && (
          <motion.div
            animate={{ y: [0, 5, 0], opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="mt-7 hidden items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-white/65 md:flex"
          >
            {copy.scrollLabel}
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
