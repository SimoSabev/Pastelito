'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { useLang } from '@/components/i18n/LangProvider';

const EASE = [0.22, 1, 0.36, 1] as const;
const HERO_IMG =
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80';
const SIDE_IMG =
  'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80';

export function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  const marqueeItems = [
    t.hero.marquee.signature,
    t.hero.marquee.handcrafted,
    t.hero.marquee.established,
    t.hero.marquee.fresh,
    t.hero.marquee.dawn,
  ];

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-cream">
      {/* Top marquee — editorial signature strip */}
      <div className="absolute inset-x-0 top-0 z-10 overflow-hidden border-b border-chocolate/10 bg-cream/60 py-3 backdrop-blur">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          className="flex shrink-0 whitespace-nowrap"
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center gap-6 px-6 font-serif text-xs uppercase tracking-[0.4em] text-chocolate/70">
              {marqueeItems.map((m, j) => (
                <span key={j} className="flex items-center gap-6">
                  <span>{m}</span>
                  <span className="text-rose">✦</span>
                </span>
              ))}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Background tint grid */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cream via-dough/60 to-pink/20" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[92rem] grid-cols-12 items-center gap-6 px-4 pb-16 pt-24 sm:px-6 lg:px-10">
        {/* LEFT — editorial type */}
        <motion.div
          style={{ y: yText }}
          className="col-span-12 lg:col-span-7 xl:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60"
          >
            <span className="h-px w-10 bg-chocolate/30" />
            <span>{t.hero.index}</span>
            <span className="h-px w-10 bg-chocolate/30" />
            <span>{t.hero.kind}</span>
          </motion.div>

          <h1 className="font-serif leading-[0.88] tracking-[-0.03em] text-chocolate">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.05 }}
              className="block text-[clamp(4rem,14vw,12rem)] font-bold"
            >
              {t.hero.titlePrefix}<span className="italic text-rose">{t.hero.titleItalic}</span>{t.hero.titleSuffix}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="mt-2 block text-[clamp(1.75rem,4.5vw,3.5rem)] font-light italic text-chocolate/80"
            >
              {t.hero.subtitle1} <span className="text-chocolate">{t.hero.subtitle2}</span>
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
            className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-[auto_1fr] sm:items-start"
          >
            <p className="max-w-sm text-sm leading-relaxed text-chocolate/70 sm:text-base">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <Link
                href="/order"
                className="group inline-flex items-center gap-3 rounded-full bg-chocolate px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg"
              >
                {t.hero.orderNow}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.22em] text-chocolate/80 transition-colors hover:text-chocolate"
              >
                <span className="relative">
                  {t.hero.viewMenu}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-chocolate transition-transform duration-500 group-hover:scale-x-100" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Editorial stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-chocolate/15 pt-6"
          >
            {[
              { k: t.hero.stats.rating.k, l: t.hero.stats.rating.l, sub: <Star className="h-3 w-3 fill-caramel text-caramel" /> },
              { k: t.hero.stats.orders.k, l: t.hero.stats.orders.l, sub: t.hero.stats.orders.sub },
              { k: t.hero.stats.sourdough.k, l: t.hero.stats.sourdough.l, sub: t.hero.stats.sourdough.sub },
            ].map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="flex items-baseline gap-1 font-serif text-3xl font-bold text-chocolate sm:text-4xl">
                  {s.k}
                  {typeof s.sub !== 'string' && s.sub}
                </span>
                <span className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-chocolate/50">
                  {s.l}
                </span>
                {typeof s.sub === 'string' && (
                  <span className="text-[0.65rem] text-chocolate/40">{s.sub}</span>
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — image collage */}
        <div className="col-span-12 lg:col-span-5 xl:col-span-5 relative h-[55svh] min-h-[420px] lg:h-[78svh]">
          {/* Big portrait card */}
          <motion.div
            style={{ y: yImg }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            className="absolute right-0 top-0 h-full w-[78%] overflow-hidden rounded-[2rem] shadow-warm-lg"
          >
            <img
              src={HERO_IMG}
              alt={t.hero.productName}
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/25 via-transparent to-transparent" />
            <div className="absolute left-5 top-5 rounded-full bg-cream/85 px-4 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-chocolate backdrop-blur">
              {t.hero.todayBadge}
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-cream">
              <div>
                <div className="font-serif text-xs italic opacity-80">{t.hero.productNumber}</div>
                <div className="font-serif text-xl font-bold">{t.hero.productName}</div>
              </div>
              <div className="rounded-full bg-cream/95 px-3 py-1.5 text-xs font-bold text-chocolate">
                38 {t.common.currency}
              </div>
            </div>
          </motion.div>

          {/* Small offset card */}
          <motion.div
            style={{ rotate }}
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.45 }}
            className="absolute -left-2 bottom-8 h-[42%] w-[48%] overflow-hidden rounded-3xl border-4 border-cream shadow-warm-lg"
          >
            <img
              src={SIDE_IMG}
              alt="Almond croissant"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-2 left-2 rounded-full bg-chocolate px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-cream">
              {t.hero.bestseller}
            </div>
          </motion.div>

          {/* Price tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.8 }}
            className="absolute right-6 top-1/3 flex h-24 w-24 items-center justify-center rounded-full bg-rose text-center text-cream shadow-warm-lg sm:h-28 sm:w-28"
          >
            <div className="rotate-[-8deg]">
              <div className="font-serif text-[0.6rem] uppercase tracking-[0.2em] opacity-80">{t.hero.priceFrom}</div>
              <div className="font-serif text-2xl font-bold">3.20</div>
              <div className="font-serif text-[0.6rem] uppercase tracking-[0.2em] opacity-80">{t.common.currency}</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom ticker — scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.4em] text-chocolate/40">
        <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2.4, repeat: Infinity }}>
          {t.hero.scroll}
        </motion.span>
      </div>
    </section>
  );
}
