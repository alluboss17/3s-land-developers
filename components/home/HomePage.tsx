'use client';

import { useCallback, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import { getHomeCopy } from './copy';
import FinalCtaSection from './FinalCtaSection';
import EstimatorSection from './EstimatorSection';
import FloatingWhatsApp from './FloatingWhatsApp';
import GallerySection from './GallerySection';
import HeroSection from './HeroSection';
import InquiryModal from './InquiryModal';
import PlanningSection from './PlanningSection';
import PlotSizesSection from './PlotSizesSection';
import StatsSection from './StatsSection';
import StorySection from './StorySection';

export default function HomePage() {
  const { language } = useLanguage();
  const t = translations[language];
  const isBn = language === 'bn';
  const reduceMotion = useReducedMotion() ?? false;
  const copy = getHomeCopy(isBn);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState('');

  const openInquiry = (topic: string) => {
    setSelectedInquiry(topic);
    setIsModalOpen(true);
  };

  const closeInquiry = useCallback(() => setIsModalOpen(false), []);

  const section = { copy, t, isBn, reduceMotion, openInquiry };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-white text-slate-900 selection:bg-emerald-900 selection:text-white">
      <FloatingWhatsApp isBn={isBn} />
      <HeroSection {...section} />
      <StatsSection copy={copy} reduceMotion={reduceMotion} />
      <StorySection {...section} />
      <PlotSizesSection {...section} />
      <PlanningSection copy={copy} reduceMotion={reduceMotion} />
      <GallerySection copy={copy} t={t} />
      <EstimatorSection {...section} />
      <FinalCtaSection {...section} />
      <InquiryModal
        isOpen={isModalOpen}
        topic={selectedInquiry}
        onClose={closeInquiry}
        copy={copy}
        isBn={isBn}
        reduceMotion={reduceMotion}
      />
    </main>
  );
}
