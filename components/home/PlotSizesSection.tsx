'use client';

import { motion } from 'framer-motion';
import { Square } from 'lucide-react';
import { PLOT_SIZES } from './constants';
import type { SectionProps } from './types';

/** Plot size shortcuts that open a pre-filled enquiry. */
export default function PlotSizesSection({
  copy,
  t,
  isBn,
  reduceMotion,
  openInquiry,
}: Pick<SectionProps, 'copy' | 't' | 'isBn' | 'reduceMotion' | 'openInquiry'>) {
  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.75 }}
      className="w-full border-y border-slate-200 bg-slate-50 px-5 py-20 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-800 sm:text-xs sm:tracking-[0.3em]">
              {t.plots.badge}
            </span>

            <h2 className="text-3xl font-serif leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              {copy.plotSection.title}
            </h2>
          </div>

          <p className="max-w-xl text-sm font-light leading-7 text-slate-600 sm:text-base sm:leading-8">
            {copy.plotSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-5">
          {PLOT_SIZES.map((size, index) => (
            <motion.button
              key={size}
              type="button"
              onClick={() =>
                openInquiry(`${size} ${isBn ? 'কাঠা' : 'Katha'}`)
              }
              initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.035,
              }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="group flex min-h-28 flex-col items-center justify-center bg-white px-3 py-6 text-center transition-colors duration-300 hover:bg-emerald-50 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 sm:min-h-32 sm:py-8"
            >
              <Square
                className="mb-3 h-4 w-4 text-emerald-800/70 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
              />

              <span className="text-lg font-serif text-slate-800 transition-colors group-hover:text-emerald-900 sm:text-xl">
                {size} {isBn ? 'কাঠা' : 'Katha'}
              </span>

              <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.09em] text-slate-400 sm:text-[10px]">
                {copy.plotSection.inquire}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="mt-4 text-xs font-light leading-6 text-slate-500">
          {copy.plotSection.note}
        </p>
      </div>
    </motion.section>
  );
}
