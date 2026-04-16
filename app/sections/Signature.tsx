'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';

const IMG_A = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80';
const IMG_B = 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80';
const IMG_C = 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=900&q=80';

export function Signature() {
  return (
    <section className="relative overflow-hidden bg-chocolate py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,240,228,0.4),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(232,64,112,0.5),transparent_45%)]" />
      </div>

      <div className="relative mx-auto max-w-[92rem] px-4 sm:px-6 lg:px-10">
        {/* Header strip */}
        <ScrollReveal>
          <div className="mb-16 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-cream/60">
                <span className="h-px w-8 bg-cream/40" /> Index · 02
                <span className="h-px w-8 bg-cream/40" /> The Signature
              </div>
              <h2 className="font-serif text-[clamp(2.5rem,6.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.02em]">
                Three things <span className="italic text-rose">we do</span>
                <br /> better than <span className="underline decoration-rose decoration-4 underline-offset-[0.12em]">anyone</span>.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="text-sm leading-relaxed text-cream/70">
                No sprinkles, no fondant castles. Just three disciplines sharpened daily —
                lamination, ganache, crumb. Everything else follows.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              n: '01',
              title: 'Laminated',
              body: 'Seventy-two folds. Butter sourced from French Normandy. The layers speak.',
              img: IMG_A,
            },
            {
              n: '02',
              title: 'Tempered',
              body: 'Valrhona 72 % cocoa, tempered at 31 °C. Snap you can hear across a quiet room.',
              img: IMG_B,
            },
            {
              n: '03',
              title: 'Crumbed',
              body: 'Pâte à choux baked twice. Filled only at the last minute. Never soft, never soggy.',
              img: IMG_C,
            },
          ].map((c, i) => (
            <ScrollReveal key={c.n} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-cream/10 bg-cream/5 p-6 backdrop-blur-sm"
              >
                <div className="relative aspect-[5/6] w-full overflow-hidden rounded-2xl">
                  <img src={c.img} alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate via-transparent to-transparent opacity-70" />
                  <span className="absolute left-4 top-4 font-serif text-xs uppercase tracking-[0.3em] text-cream/70">
                    № {c.n}
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/70">{c.body}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-cream/50 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA strip */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 flex flex-col items-start gap-6 border-t border-cream/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-xl italic text-cream/80 sm:text-2xl">
              Want it for Saturday? <span className="text-rose">Order by Thursday, 6pm.</span>
            </p>
            <Link
              href="/order"
              className="group inline-flex items-center gap-3 rounded-full border border-cream/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-cream transition-all hover:border-rose hover:text-rose"
            >
              Start an order
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
