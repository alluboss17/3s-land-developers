'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import {
  DEFAULT_PLOT_PRICE,
  DOWN_PAYMENT_RATE,
  MAX_PLOT_PRICE,
  MIN_PLOT_PRICE,
  PLOT_PRICE_STEP,
} from './constants';
import type { SectionProps } from './types';

/** Illustrative price and down-payment estimator. Not a plot-specific quotation. */
export default function EstimatorSection({
  copy,
  isBn,
  reduceMotion,
  openInquiry,
}: Pick<SectionProps, 'copy' | 'isBn' | 'reduceMotion' | 'openInquiry'>) {
  const [estimatedPrice, setEstimatedPrice] = useState(DEFAULT_PLOT_PRICE);

  const downPayment = Math.round(estimatedPrice * DOWN_PAYMENT_RATE);
  const remainingBalance = estimatedPrice - downPayment;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat(isBn ? 'bn-BD' : 'en-IN', {
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <motion.section
      initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduceMotion ? 0 : 0.75 }}
      className="w-full border-t border-slate-900 bg-slate-950 px-5 py-20 text-white sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-400 sm:text-xs sm:tracking-[0.3em]">
            {copy.calculator.eyebrow}
          </span>

          <h2 className="mb-5 text-3xl font-serif leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {copy.calculator.title}
          </h2>

          <p className="text-sm font-light leading-7 text-slate-400 sm:text-base sm:leading-8">
            {copy.calculator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 border border-slate-800 bg-slate-900 p-4 sm:gap-6 sm:p-7 md:grid-cols-2 md:gap-8 md:p-9">
          <div className="flex flex-col p-2 sm:p-3">
            <label
              htmlFor="plot-price"
              className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-300"
            >
              {copy.calculator.selectedPrice}
            </label>

            <div className="mb-5 text-3xl font-serif text-white sm:text-4xl">
              BDT {formatCurrency(estimatedPrice)}
            </div>

            <input
              id="plot-price"
              type="range"
              min={MIN_PLOT_PRICE}
              max={MAX_PLOT_PRICE}
              step={PLOT_PRICE_STEP}
              value={estimatedPrice}
              onChange={(event) =>
                setEstimatedPrice(Number(event.target.value))
              }
              aria-valuetext={`BDT ${formatCurrency(estimatedPrice)}`}
              className="h-2 w-full cursor-pointer accent-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            />

            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-400">
              <span>{copy.calculator.minimum}</span>
              <span>{copy.calculator.maximum}</span>
            </div>

            <div className="mt-8 border border-slate-800 bg-slate-950/70 p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-300">
                <CalendarDays className="h-4 w-4 shrink-0" />

                <h3 className="text-xs font-bold uppercase tracking-[0.12em]">
                  {copy.calculator.registration}
                </h3>
              </div>

              <p className="text-sm font-light leading-7 text-slate-300">
                {copy.calculator.registrationText}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-slate-800 bg-slate-950 p-5 sm:p-7">
            <div className="space-y-6 sm:space-y-7">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500 sm:text-xs">
                  {copy.calculator.downPayment}
                </p>

                <p className="text-3xl font-serif text-emerald-400 sm:text-4xl">
                  BDT {formatCurrency(downPayment)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {isBn
                    ? 'মোট মূল্যের ৩৩%'
                    : '33% of the estimated price'}
                </p>
              </div>

              <div className="h-px w-full bg-slate-800" />

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500 sm:text-xs">
                  {copy.calculator.remaining}
                </p>

                <p className="text-2xl font-serif text-white sm:text-3xl">
                  BDT {formatCurrency(remainingBalance)}
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {isBn
                    ? 'বাকি অর্থ পরিশোধের সময়সূচি বিক্রয় দলের কাছ থেকে নিশ্চিত করুন।'
                    : 'Confirm the remaining payment schedule with the sales team.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openInquiry(
                  `${isBn ? 'আনুমানিক মূল্য' : 'Estimated price'}: BDT ${formatCurrency(estimatedPrice)}; ${
                    isBn ? '৩৩% ডাউন পেমেন্ট' : '33% down payment'
                  }: BDT ${formatCurrency(downPayment)}`
                )
              }
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-emerald-800 px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:tracking-[0.15em]"
            >
              {copy.calculator.ask}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-4xl text-center text-xs font-light leading-6 text-slate-500">
          {copy.calculator.note}
        </p>
      </div>
    </motion.section>
  );
}
