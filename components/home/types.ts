import type { translations } from '@/lib/translations';
import type { HomeCopy } from './copy';

export type Translations = (typeof translations)[keyof typeof translations];

export type OpenInquiry = (topic: string) => void;

/** Props every home page section can receive; each section takes only what it needs. */
export type SectionProps = {
  copy: HomeCopy;
  t: Translations;
  isBn: boolean;
  reduceMotion: boolean;
  openInquiry: OpenInquiry;
};
