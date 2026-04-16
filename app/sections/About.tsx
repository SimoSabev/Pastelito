'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Award, ArrowUpRight, Quote } from 'lucide-react';
import { useLang } from '@/components/i18n/LangProvider';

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
  const { t, lang } = useLang();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-6%', '12%']);

  const numbersLabel = lang === 'bg' ? 'С числа · Индекс 02' : 'By the numbers · Index 02';
  const updatedLabel = lang === 'bg' ? 'Обновено ежедневно' : 'Updated daily';
  const storyIdx = lang === 'bg' ? 'Индекс · 03' : 'Index · 03';
  const storyLabel = lang === 'bg' ? 'Нашата история' : 'Our story';
  const valuesIdx = lang === 'bg' ? 'Индекс · 04' : 'Index · 04';
  const valuesLabel = lang === 'bg' ? 'Ценностите' : 'The Values';
  const rulesTitle = lang === 'bg' ? (<>Три <span className="italic text-rose">правила</span><br /> които пазим.</>) : (<>Three <span className="italic text-rose">rules</span><br /> we keep.</>);
  const rulesDesc = lang === 'bg' ? 'Всичко друго — менюто, сезоните, екипът — се променя. Тези не.' : "Everything else — menus, seasons, staff — changes. These don't.";
  const bakerGuild = lang === 'bg' ? 'Българска пекарска гилдия · Злато · 2023' : 'Bulgarian Bakery Guild · Gold · 2023';
  const storyCta = lang === 'bg'
    ? (<>Намини преди 11. <span className="text-rose">Кроасаните пеят най-силно топли.</span></>)
    : (<>Come by before 11. <span className="text-rose">The croissants sing loudest warm.</span></>);

  const images = [IMG_D, IMG_C, HERO_IMG];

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
              <span className="h-px w-8 bg-chocolate/30" /> {t.about.index}
              <span className="h-px w-8 bg-chocolate/30" /> Varna
            </motion.div>
            <h1 className="font-serif text-[clamp(2.75rem,10vw,7rem)] font-bold leading-[0.88] tracking-[-0.03em] text-chocolate">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                className="block"
              >
                {t.about.title1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="block italic"
              >
                <span className="text-rose">{lang === 'bg' ? 'големи' : 'big'}</span> {lang === 'bg' ? 'фурни.' : 'ovens.'}
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              className="mt-10 max-w-lg text-base leading-relaxed text-chocolate/70 sm:text-lg"
            >
              {t.about.lede}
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
                <div className="font-serif text-[0.6rem] uppercase tracking-[0.3em] opacity-80">{lang === 'bg' ? 'Осн.' : 'Est.'}</div>
                <div className="font-serif text-4xl font-bold">2015</div>
              </div>
              <div className="rounded-full border border-cream/30 bg-cream/10 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] backdrop-blur">
                {t.about.overlay.place}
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
              {numbersLabel}
            </div>
            <div className="text-xs text-chocolate/40">{updatedLabel}</div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.about.stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
              className="group relative overflow-hidden rounded-3xl border border-chocolate/10 bg-white p-5 sm:p-6"
            >
              <div className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-chocolate">
                {item.decimal ? (
                  <>
                    <AnimatedCounter end={Math.floor(item.k)} />
                    <span className="text-rose">.</span>
                    <AnimatedCounter end={Math.round((item.k - Math.floor(item.k)) * 10)} />
                  </>
                ) : (
                  <>
                    <AnimatedCounter end={item.k} />
                    {item.suffix && <span className="text-rose">{item.suffix}</span>}
                  </>
                )}
              </div>
              <div className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate/55">
                {item.l}
              </div>
              <div className="mt-1 text-[0.6rem] text-chocolate/40">
                {item.sub}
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
                <span className="h-px w-8 bg-cream/40" /> {storyIdx}
                <span className="h-px w-8 bg-cream/40" /> {storyLabel}
              </div>
              <h2 className="font-serif text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.02em]">
                <Quote className="mr-3 inline h-8 w-8 text-rose sm:h-10 sm:w-10" />
                {t.about.storyTitle}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
                {t.about.storyBody1}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
                {t.about.storyBody2}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.22em]">
                <Award className="h-4 w-4 text-rose" />
                <span>{bakerGuild}</span>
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
                <span className="h-px w-8 bg-chocolate/30" /> {valuesIdx}
                <span className="h-px w-8 bg-chocolate/30" /> {valuesLabel}
              </div>
              <h2 className="font-serif text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
                {rulesTitle}
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="text-sm leading-relaxed text-chocolate/65">
                {rulesDesc}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {t.about.values.map((v, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl border border-chocolate/10 bg-white"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden">
                  <img
                    src={images[i]}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-chocolate backdrop-blur">
                    № 0{i + 1}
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
              {storyCta}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/order"
                className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-transform hover:-translate-y-0.5"
              >
                {t.about.ctaOrder} <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-chocolate transition-colors hover:border-chocolate"
              >
                {t.about.ctaVisit}
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
