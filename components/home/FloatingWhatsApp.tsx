'use client';

import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';
import type { SectionProps } from './types';

/** Fixed WhatsApp shortcut shown in the corner of the home page. */
export default function FloatingWhatsApp({ isBn }: Pick<SectionProps, 'isBn'>) {
  const message = isBn
    ? 'হ্যালো ৩এস ল্যান্ড ডেভেলপারস, আমি অবকাশ লেক ভিউ সোসাইটি সম্পর্কে বিস্তারিত জানতে আগ্রহী।'
    : 'Hello 3S Land Developers, I would like to learn more about Abakash Lake View Society.';

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isBn ? 'হোয়াটসঅ্যাপে যোগাযোগ করুন' : 'Contact on WhatsApp'}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-emerald-700 text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
    </a>
  );
}
