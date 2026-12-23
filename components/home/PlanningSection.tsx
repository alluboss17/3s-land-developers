'use client';

import { motion } from 'framer-motion';
import type { SectionProps } from './types';

/** Planning priorities. Facilities must be confirmed from the noksha (layout plan). */
export default function PlanningSection({
  copy,
  reduceMotion,
}: Pick<SectionProps, 'copy' | 'reduceMotion'>) {
  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.75 }}
      className="w-full bg-white px-5 py-20 text-center sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-800 sm:text-xs sm:tracking-[0.3em]">
          {copy.planning.eyebrow}
        </span>

        <h2 className="mb-6 text-3xl font-serif leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
          {copy.planning.title}
        </h2>

        <p className="text-sm font-light leading-7 text-slate-600 sm:text-base sm:leading-8">
          {copy.planning.subtitle}
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 md:grid-cols-4 md:gap-6">
        {copy.planning.cards.map(({ title, detail, Icon }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : index * 0.06,
            }}
            className="group flex flex-col items-center border border-slate-200 bg-slate-50 px-5 py-7 transition-colors duration-300 hover:border-emerald-800/30 hover:bg-emerald-50/50 sm:px-6 sm:py-8"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 group-hover:border-emerald-800/30 group-hover:bg-emerald-900 group-hover:text-white">
              <Icon className="h-6 w-6" strokeWidth={1.5} />
            </div>

            <h3 className="mb-2 text-lg font-serif text-slate-950">
              {title}
            </h3>

            <p className="text-sm font-light leading-6 text-slate-600">
              {detail}
            </p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
