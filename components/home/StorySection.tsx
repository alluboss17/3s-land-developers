'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { SectionProps } from './types';

/** Company story with project photography. */
export default function StorySection({
  copy,
  t,
  isBn,
  reduceMotion,
}: Pick<SectionProps, 'copy' | 't' | 'isBn' | 'reduceMotion'>) {
  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.75 }}
      className="w-full bg-white px-5 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/wide.jpg"
              alt={copy.story.imageAlt}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 45vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-4 right-4 border border-white/20 bg-slate-950 px-5 py-4 text-white shadow-xl sm:bottom-6 sm:-right-5 sm:px-7 sm:py-6">
            <div className="text-3xl font-serif sm:text-4xl">20+</div>
            <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-300 sm:text-[10px]">
              {isBn ? 'বছরের অভিজ্ঞতা' : 'Years of experience'}
            </div>
          </div>
        </div>

        <div className="pt-4 lg:pt-0">
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-800 sm:text-xs sm:tracking-[0.3em]">
            {t.about.badge}
          </span>

          <h2 className="mb-7 text-3xl font-serif leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            {t.about.title}
          </h2>

          <div className="space-y-5 text-sm font-light leading-7 text-slate-600 sm:text-base sm:leading-8">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 border-b border-emerald-800/40 pb-2 text-xs font-bold uppercase tracking-[0.12em] text-emerald-900 transition-colors hover:border-emerald-700 hover:text-emerald-700 sm:tracking-[0.16em]"
          >
            {copy.story.link}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
