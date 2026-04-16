'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Award, ArrowUpRight, Quote } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_IMG = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80';
const IMG_B = 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80';
const IMG_C = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80';
const IMG_D = 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80';

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  useEffect(() => {
    if (!isInView) return;
    let raf = 0;
    let startTime: number | null = null;
    const tick = (t: number) => {
      if (startTime === null) startTime = t;
      const progress = Math.min((t - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-6%', '12%']);

  return (
    <section id="about" className="relative bg-cream">
      {/* HERO BAND */}
      <div className="relative overflow-hidden border-b border-chocolate/10">
        <div className="mx-auto grid max-w-[92rem] grid-cols-12 gap-6 px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-10 lg:pt-20">
          <div className="col-span-12 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60"
            >
              <span className="h-px w-8 bg-chocolate/30" /> About · Index 01
              <span className="h-px w-8 bg-chocolate/30" /> Varna
            </motion.div>
            <h1 className="font-serif text-[clamp(2.75rem,10vw,7rem)] font-bold leading-[0.88] tracking-[-0.03em] text-chocolate">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                className="block"
              >
                A small room,
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="block italic"
              >
                <span className="text-rose">big</span> ovens.
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              className="mt-10 max-w-lg text-base leading-relaxed text-chocolate/70 sm:text-lg"
            >
              Pastelito is a four-table patisserie on Pazar Orehezo, Младост II. Started by
              two cousins in 2015 with one deck oven, one intention: bake things we would eat
              ourselves — and nothing we wouldn't.
            </motion.p>
          </div>

          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            className="relative col-span-12 aspect-[4/5] max-h-[36rem] overflow-hidden rounded-[2rem] shadow-warm-lg lg:col-span-5 lg:aspect-auto lg:max-h-none"
          >
            <motion.img
              style={{ y: yImg, scale: 1.12 }}
              src={HERO_IMG}
              alt="Pastelito kitchen"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/40 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-cream">
              <div>
                <div className="font-serif text-[0.6rem] uppercase tracking-[0.3em] opacity-80">Est.</div>
                <div className="font-serif text-4xl font-bold">2015</div>
              </div>
              <div className="rounded-full border border-cream/30 bg-cream/10 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] backdrop-blur">
                Pazar Orehezo
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* STATS */}
      <div className="mx-auto max-w-[92rem] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <ScrollReveal>
          <div className="mb-10 flex items-end justify-between">
            <div className="text-xs uppercase tracking-[0.3em] text-chocolate/60">
              By the numbers · Index 02
            </div>
            <div className="text-xs text-chocolate/40">Updated daily</div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            { n: 10, s: '+', k: 'Years baking', d: 0 },
            { n: 5000, s: '+', k: 'Cakes delivered', d: 0.06 },
            { n: 1200, s: '+', k: 'Happy customers', d: 0.12 },
            { n: 49, s: 'deci', k: 'Google rating', d: 0.18 },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: item.d, ease: EASE }}
              className="group relative overflow-hidden rounded-3xl border border-chocolate/10 bg-white p-5 sm:p-6"
            >
              <div className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-chocolate">
                {item.s === 'deci' ? (
                  <>
                    <AnimatedCounter end={4} />
                    <span className="text-rose">.</span>
                    <AnimatedCounter end={9} />
                  </>
                ) : (
                  <>
                    <AnimatedCounter end={item.n} />
                    {item.s === '+' && <span className="text-rose">+</span>}
                  </>
                )}
              </div>
              <div className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate/55">
                {item.k}
              </div>
              <div className="mt-4 flex justify-end">
                <div className="h-px w-10 bg-chocolate/20 transition-all duration-500 group-hover:w-16 group-hover:bg-rose" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* STORY SPLIT */}
      <div className="bg-chocolate text-cream">
        <div className="mx-auto grid max-w-[92rem] grid-cols-12 gap-6 px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
          <ScrollReveal direction="up">
            <div className="col-span-12 lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
                <img src={IMG_B} alt="" className="h-full w-full object-cover" />
              </div>
            </div>
          </ScrollReveal>

          <div className="col-span-12 lg:col-span-7 lg:pl-8">
            <ScrollReveal>
              <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-cream/60">
                <span className="h-px w-8 bg-cream/40" /> Index · 03
                <span className="h-px w-8 bg-cream/40" /> Our story
              </div>
              <h2 className="font-serif text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.02em]">
                <Quote className="mr-3 inline h-8 w-8 text-rose sm:h-10 sm:w-10" />
                We don't bake for Instagram.
                <br className="hidden sm:block" />{' '}
                <span className="italic text-rose">We bake for the neighbour</span>
                <br className="hidden sm:block" /> who comes every Saturday.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
                French butter from Normandy. Bulgarian milk. Valrhona chocolate. Yeast we've been
                keeping alive since the first week. No colourings, no fondant, no shortcuts that
                would show up a week later.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
                Three bakers, one pastry chef, one cat named Tartine who is technically not staff.
                Wholesale for six Varna cafés, retail every morning from nine. Closed Mondays,
                because rest is an ingredient too.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.22em]">
                <Award className="h-4 w-4 text-rose" />
                <span>Bulgarian Bakery Guild · Gold · 2023</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* TEAM / VALUES */}
      <div className="mx-auto max-w-[92rem] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
        <ScrollReveal>
          <div className="mb-12 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
                <span className="h-px w-8 bg-chocolate/30" /> Index · 04
                <span className="h-px w-8 bg-chocolate/30" /> The Values
              </div>
              <h2 className="font-serif text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
                Three <span className="italic text-rose">rules</span>
                <br /> we keep.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="text-sm leading-relaxed text-chocolate/65">
                Everything else — menus, seasons, staff — changes. These don't.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              n: '01',
              title: 'Butter is not optional.',
              body: 'French Normandy, 82% fat. No margarine, no vegetable shortening, no compromise. You taste the difference in every layer.',
              img: IMG_D,
            },
            {
              n: '02',
              title: 'Time is an ingredient.',
              body: '48-hour fermentation on sourdough. 72 folds on laminated dough. Nothing is rushed, because nothing rushed tastes right.',
              img: IMG_C,
            },
            {
              n: '03',
              title: 'We know your name.',
              body: 'Small bakery, small counter. If you come twice, we remember your order. If you come thrice, you get the good gossip.',
              img: HERO_IMG,
            },
          ].map((v, i) => (
            <ScrollReveal key={v.n} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl border border-chocolate/10 bg-white"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden">
                  <img
                    src={v.img}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-chocolate backdrop-blur">
                    № {v.n}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-xl font-bold leading-tight text-chocolate sm:text-2xl">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-chocolate/65">{v.body}</p>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* CTA STRIP */}
      <ScrollReveal>
        <div className="mx-auto max-w-[92rem] px-4 pb-20 sm:px-6 sm:pb-28 lg:px-10">
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-chocolate/10 bg-cream p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
            <p className="font-serif text-2xl italic leading-tight text-chocolate sm:text-3xl">
              Come by before 11. <span className="text-rose">The croissants sing loudest warm.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/order"
                className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-transform hover:-translate-y-0.5"
              >
                Order <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-chocolate transition-colors hover:border-chocolate"
              >
                Visit us
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
