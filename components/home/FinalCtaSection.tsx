'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRIMARY_PHONE } from '@/lib/site';
import type { SectionProps } from './types';

/** Closing call to action. */
export default function FinalCtaSection({
  copy,
  isBn,
  reduceMotion,
  openInquiry,
}: Pick<SectionProps, 'copy' | 'isBn' | 'reduceMotion' | 'openInquiry'>) {
  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="flex w-full flex-col items-center bg-slate-50 px-5 py-20 text-center text-slate-950 sm:px-6 md:py-28"
    >
      <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-800 sm:text-xs sm:tracking-[0.3em]">
        {copy.cta.eyebrow}
      </span>

      <h2 className="mb-6 max-w-4xl text-3xl font-serif leading-tight tracking-tight sm:text-4xl md:text-6xl">
        {copy.cta.title}
      </h2>

      <p className="mb-9 max-w-2xl text-sm font-light leading-7 text-slate-600 sm:text-base sm:leading-8 md:mb-12">
        {copy.cta.description}
      </p>

      <button
        type="button"
        onClick={() =>
          openInquiry(
            isBn ? 'অবকাশ লেক ভিউ সোসাইটি' : 'Abakash Lake View Society'
          )
        }
        className="inline-flex min-h-12 items-center justify-center gap-3 bg-slate-950 px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-xl shadow-slate-900/10 transition-all duration-300 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:px-10 sm:tracking-[0.18em]"
      >
        {copy.cta.button}
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="mt-6 text-sm text-slate-600">
        {isBn ? 'অথবা সরাসরি কল করুন:' : 'Or call us directly:'}{' '}
        <a
          href={`tel:${PRIMARY_PHONE.tel}`}
          className="font-semibold text-emerald-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          {PRIMARY_PHONE.display}
        </a>
      </p>
    </motion.section>
  );
}
