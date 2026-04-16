'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Мария Петрова',
    text: 'Страхотно място! Правят много вкусни торти, сладки, диетични торти, еклери и други вкусотийки. Струва си да посетите!',
    rating: 5,
    platform: 'Google',
  },
  {
    id: 2,
    name: 'Николай Маринов',
    text: 'Страхотно място, чисто, уютно и много приветлив и отзивчив персонал. Тортите и десертите са просто великолепни!',
    rating: 5,
    platform: 'Facebook',
  },
  {
    id: 3,
    name: 'Анджелина Добрева',
    text: 'Високо качество и качествени продукти! Добър асортимент изработен с много любов и професионализъм! Горещо препоръчвам!',
    rating: 5,
    platform: 'Google',
  },
  {
    id: 4,
    name: 'Стефан Иванов',
    text: 'Прекрасно място! Вкусни десерти, страхотна обстановка и персонала е много любезен! Препоръчвам с две ръце!',
    rating: 5,
    platform: 'Facebook',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-chocolate mb-4">
              Какво казват нашите клиенти
            </h2>
            <p className="text-chocolate-light text-lg max-w-2xl mx-auto">
              Реални отзиви от доволни клиенти
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all relative"
              >
                <Quote className="w-10 h-10 text-caramel/30 absolute top-6 right-6" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-caramel text-caramel" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-chocolate-light leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-chocolate">{testimonial.name}</p>
                    <p className="text-sm text-chocolate-light">{testimonial.platform}</p>
                  </div>
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                    <span className="font-serif font-bold text-chocolate">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Rating Summary */}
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
                <p className="text-sm text-chocolate-light">37 отзива в Google</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}