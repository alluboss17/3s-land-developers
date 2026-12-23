'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from './constants';
import type { SectionProps } from './types';

/** Responsive photo strip linking to the full gallery. */
export default function GallerySection({
  copy,
  t,
}: Pick<SectionProps, 'copy' | 't'>) {
  return (
    <section className="w-full bg-slate-950 pt-20 text-white md:pt-24">
      <div className="mx-auto mb-9 flex max-w-7xl flex-col gap-5 px-5 sm:px-6 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400 sm:text-xs sm:tracking-[0.3em]">
            {t.gallery.badge}
          </span>

          <h2 className="text-3xl font-serif leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {t.gallery.title}
          </h2>
        </div>

        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-[0.12em] text-emerald-300 transition-colors hover:text-white md:self-auto md:tracking-[0.18em]"
        >
          {t.gallery.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-px bg-slate-800 sm:grid-cols-2 lg:h-[460px] lg:grid-cols-4">
        {HERO_IMAGES.slice().reverse().map((image, index) => (
          <Link
            key={image}
            href="/gallery"
            className="group relative aspect-[4/3] overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400 sm:aspect-[5/4] lg:aspect-auto lg:h-full"
          >
            <Image
              src={image}
              alt={copy.gallery.imageAlt(index)}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
              className="object-cover object-center transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:bottom-5 sm:left-5">
              {copy.gallery.label} 0{index + 1}
            </span>

            <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center border border-white/35 bg-slate-950/25 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
