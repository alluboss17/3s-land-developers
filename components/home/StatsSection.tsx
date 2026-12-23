'use client';

import { motion } from 'framer-motion';
import type { SectionProps } from './types';

/** Headline company statistics (figures supplied by the client). */
export default function StatsSection({
  copy,
  reduceMotion,
}: Pick<SectionProps, 'copy' | 'reduceMotion'>) {
  return (
    <section className="relative z-20 w-full border-b border-white/10 bg-slate-950 px-5 py-10 text-white sm:px-6 md:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 md:gap-6">
        {copy.metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              delay: reduceMotion ? 0 : index * 0.07,
            }}
            className="flex min-h-28 flex-col items-center justify-center border border-white/10 bg-white/[0.025] px-3 py-5 text-center transition-colors duration-300 hover:border-emerald-500/35 hover:bg-white/[0.045] sm:min-h-32 sm:px-5"
          >
            <div className="text-3xl font-serif font-light tracking-tight text-white sm:text-4xl">
              {item.value}
            </div>
            <div className="mt-3 max-w-[13rem] text-[10px] font-medium leading-5 tracking-[0.06em] text-slate-400 sm:text-xs sm:tracking-[0.1em]">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
