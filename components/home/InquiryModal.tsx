'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { PRIMARY_PHONE, whatsappUrl } from '@/lib/site';
import type { SectionProps } from './types';

/** Dialog that collects a name and phone number, then opens WhatsApp with a pre-filled message. */
export default function InquiryModal({
  copy,
  isBn,
  reduceMotion,
  isOpen,
  topic,
  onClose,
}: Pick<SectionProps, 'copy' | 'isBn' | 'reduceMotion'> & { isOpen: boolean; topic: string; onClose: () => void }) {
  // Allow visitors to close the dialog using Escape.
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
            initial={{
              scale: reduceMotion ? 1 : 0.97,
              opacity: 0,
              y: reduceMotion ? 0 : 10,
            }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{
              scale: reduceMotion ? 1 : 0.98,
              opacity: 0,
            }}
            className="relative max-h-[90svh] w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => onClose()}
              aria-label={copy.modal.close}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="inquiry-modal-title"
              className="mb-3 pr-8 text-2xl font-serif tracking-tight text-slate-950 sm:text-3xl"
            >
              {copy.modal.title}
            </h3>

            <p className="mb-6 text-sm font-light leading-6 text-slate-600">
              {copy.modal.prompt}
            </p>

            <div className="mb-6 border-l-2 border-emerald-700 bg-emerald-50 px-4 py-3">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-900">
                {copy.modal.topic}
              </p>

              <p className="break-words text-sm font-medium text-slate-900">
                {topic}
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();

                const form = event.currentTarget;

                const name = (
                  form.elements.namedItem('name') as HTMLInputElement
                ).value.trim();

                const phone = (
                  form.elements.namedItem('phone') as HTMLInputElement
                ).value.trim();

                if (!name || !phone) return;

                const message = isBn
                  ? `হ্যালো ৩এস ল্যান্ড ডেভেলপারস, আমার নাম ${name}। আমার ফোন নম্বর ${phone}। আমি ${topic} সম্পর্কে বিস্তারিত জানতে আগ্রহী।`
                  : `Hello 3S Land Developers, my name is ${name}. My phone number is ${phone}. I would like more information about: ${topic}.`;

                window.open(
                  whatsappUrl(message),
                  '_blank',
                  'noopener,noreferrer'
                );

                onClose();
              }}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-800"
                >
                  {copy.modal.name}
                </label>

                <input
                  id="inquiry-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder={copy.modal.namePlaceholder}
                  className="min-h-12 w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-800"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-phone"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-800"
                >
                  {copy.modal.phone}
                </label>

                <input
                  id="inquiry-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  placeholder={copy.modal.phonePlaceholder}
                  className="min-h-12 w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-800"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-slate-950 px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:tracking-[0.15em]"
              >
                <MessageCircle className="h-4 w-4" />
                {copy.modal.submit}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-500">
              {isBn ? 'ফোনে কথা বলতে চান?' : 'Prefer to call?'}{' '}
              <a
                href={`tel:${PRIMARY_PHONE.tel}`}
                className="font-semibold text-emerald-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                {PRIMARY_PHONE.display}
              </a>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
