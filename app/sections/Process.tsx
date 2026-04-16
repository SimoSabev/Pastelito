'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useLang } from '@/components/i18n/LangProvider';

export function Process() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const indexLabel = lang === 'bg' ? 'Индекс · 03' : 'Index · 03';
  const morningLabel = lang === 'bg' ? 'Сутринта' : 'The Morning';

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-4 sm:px-6 lg:px-10">
        <ScrollReveal>
          <div className="mb-16 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-6">
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
                <span className="h-px w-8 bg-chocolate/30" /> {indexLabel}
                <span className="h-px w-8 bg-chocolate/30" /> {morningLabel}
              </div>
              <h2 className="font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
                {t.process.title}{' '}
                <span className="italic text-rose">{t.process.titleEmphasis}</span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <p className="text-sm leading-relaxed text-chocolate/70">
                {t.process.description}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical track — sits at the exact x of each dot */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-3 bottom-3 w-px bg-chocolate/10 left-[4.75rem] sm:left-[9rem]"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="pointer-events-none absolute top-3 bottom-3 w-px bg-chocolate left-[4.75rem] sm:left-[9rem]"
          />

          <ol className="space-y-10 sm:space-y-14">
            {t.process.steps.map((s, i) => (
              <ScrollReveal key={s.time} delay={i * 0.06}>
                <li className="flex items-start gap-x-5 sm:gap-x-8">
                  {/* Time */}
                  <div className="w-14 shrink-0 pt-1 font-serif text-sm font-bold tracking-wide text-chocolate sm:w-28 sm:text-base">
                    {s.time}
                  </div>

                  {/* Dot column (zero-width, dot centered on the track) */}
                  <div className="relative w-px shrink-0">
                    <span className="absolute left-1/2 top-2 block h-3 w-3 -translate-x-1/2 rounded-full bg-chocolate ring-4 ring-cream" />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 pl-5 sm:pl-8">
                    <h3 className="font-serif text-xl font-bold text-chocolate sm:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-chocolate/65">
                      {s.body}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
