'use client';

import { useLang } from '@/components/i18n/LangProvider';
import { LandingHero } from '@/components/landing/LandingHero';
import {
  DifferenceSection,
  AssemblySection,
  VariantsStrip,
  StorySection,
} from '@/components/landing/LandingSections';

export default function Home() {
  const { lang } = useLang();
  return (
    <>
      <LandingHero lang={lang} />
      <DifferenceSection lang={lang} />
      <AssemblySection lang={lang} />
      <VariantsStrip lang={lang} />
      <StorySection lang={lang} />
    </>
  );
}
