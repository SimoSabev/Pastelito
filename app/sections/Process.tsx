'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

const steps = [
  {
    t: '04:30',
    h: 'Mise en place',
    b: 'Flour weighed, butter cubed, ovens at 230 °C. Music on, lights low.',
  },
  {
    t: '05:15',
    h: 'Lamination',
    b: 'Dough folded in three. Rested. Folded again. Rested. Forty-eight hours of patience.',
  },
  {
    t: '07:00',
    h: 'Proofing',
    b: 'Slow rise under linen. Temperature steady at 26 °C. Nothing rushed — never.',
  },
  {
    t: '08:15',
    h: 'First bake',
    b: 'Croissants go in. The kitchen smells like caramel and hazelnut.',
  },
  {
    t: '09:00',
    h: 'Doors open',
    b: 'Still warm. Still singing. You take one home before we finish counting.',
  },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-4 sm:px-6 lg:px-10">
        <ScrollReveal>
          <div className="mb-16 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-6">
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
                <span className="h-px w-8 bg-chocolate/30" /> Index · 03
                <span className="h-px w-8 bg-chocolate/30" /> The Morning
              </div>
              <h2 className="font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
                A day <span className="italic text-rose">begins</span>
                <br /> before yours.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <p className="text-sm leading-relaxed text-chocolate/70">
                Five hours of work before the first coffee is poured. Here is how the morning
                moves — minute by minute, fold by fold.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-12 sm:grid-cols-[auto_auto_1fr] sm:gap-x-10">
          {/* Progress line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="pointer-events-none absolute left-[calc(3.5rem+0.5px)] top-2 bottom-2 w-px bg-chocolate sm:left-[calc(7rem+0.5px)]"
          />
          <div className="pointer-events-none absolute left-[calc(3.5rem+0.5px)] top-2 bottom-2 w-px bg-chocolate/10 sm:left-[calc(7rem+0.5px)]" />

          {steps.map((s, i) => (
            <ScrollReveal key={s.t} delay={i * 0.06}>
              <div className="contents">
                <div className="w-14 pt-1 font-serif text-sm font-bold tracking-wide text-chocolate sm:w-28 sm:text-base">
                  {s.t}
                </div>
                <div className="relative hidden sm:flex">
                  <span className="mt-2 block h-3 w-3 rounded-full bg-chocolate ring-4 ring-cream" />
                </div>
                <div className="relative">
                  <span className="absolute -left-4 top-2 block h-2 w-2 rounded-full bg-chocolate sm:hidden" />
                  <h3 className="font-serif text-xl font-bold text-chocolate sm:text-2xl">{s.h}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-chocolate/65">{s.b}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
