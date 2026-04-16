'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Star, Quote } from 'lucide-react';
import { useLang } from '@/components/i18n/LangProvider';

export function Testimonials() {
  const { t, lang } = useLang();

  const platforms = ['Google', 'Facebook', 'Google', 'Facebook'];
  const reviewsLabel = lang === 'bg' ? 'отзива в Google' : 'reviews on Google';

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-chocolate mb-4">
              {t.testimonials.title} <span className="italic text-rose">{t.testimonials.titleEmphasis}</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.testimonials.items.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all relative"
              >
                <Quote className="w-10 h-10 text-caramel/30 absolute top-6 right-6" />

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-caramel text-caramel" />
                  ))}
                </div>

                <p className="text-chocolate-light leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-chocolate">{item.name}</p>
                    <p className="text-sm text-chocolate-light">{item.role} · {platforms[index % platforms.length]}</p>
                  </div>
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                    <span className="font-serif font-bold text-chocolate">
                      {item.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 bg-white px-8 py-4 rounded-full shadow-md">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-caramel text-caramel" />
                ))}
              </div>
              <div className="text-left">
                <p className="font-bold text-chocolate text-xl">4.9 / 5</p>
                <p className="text-sm text-chocolate-light">380 {reviewsLabel}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
