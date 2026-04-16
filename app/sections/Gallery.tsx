'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { X, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/components/i18n/LangProvider';

type Category = 'all' | 'pastry' | 'bread' | 'cake' | 'eclair';

type Product = {
  id: number;
  category: Exclude<Category, 'all'>;
  img: string;
  titleBg: string;
  titleEn: string;
  descBg: string;
  descEn: string;
  price: string;  // formatted without currency
  onRequest?: boolean;
  tag: 'bestseller' | 'new' | 'premium' | null;
  featured?: boolean;
};

const products: Product[] = [
  {
    id: 1,
    category: 'pastry',
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    titleBg: 'Бадемов кроасан',
    titleEn: 'Almond Croissant',
    descBg: 'Хрупкав кроасан с бадемов крем и хрупкави люспи',
    descEn: 'Flaky croissant with almond cream and crispy slivers',
    price: '4.50',
    tag: 'bestseller',
    featured: true,
  },
  {
    id: 2,
    category: 'eclair',
    img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Еклер Valrhona',
    titleEn: 'Valrhona Éclair',
    descBg: 'Белгийски черен шоколад 72 % в деликатно тесто',
    descEn: '72 % Belgian dark chocolate in delicate choux',
    price: '5.90',
    tag: null,
  },
  {
    id: 3,
    category: 'eclair',
    img: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Еклер с шам-фъстък',
    titleEn: 'Pistachio Éclair',
    descBg: 'Лек крем от истински шам-фъстък',
    descEn: 'Light pistachio cream in crispy choux',
    price: '5.90',
    tag: 'new',
  },
  {
    id: 4,
    category: 'bread',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Закваска багет',
    titleEn: 'Sourdough Baguette',
    descBg: 'Традиционен багет от 48-часова закваска',
    descEn: 'Traditional baguette, 48-hour sourdough',
    price: '5.20',
    tag: null,
  },
  {
    id: 5,
    category: 'cake',
    img: 'https://images.unsplash.com/photo-1586985289906-406988974504?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Малинова торта',
    titleEn: 'Raspberry Torte',
    descBg: 'Слоеве бишкот, малиново желе и ванилов мус',
    descEn: 'Biscuit layers, raspberry jelly, vanilla mousse',
    price: '38',
    tag: null,
  },
  {
    id: 6,
    category: 'pastry',
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Канеле',
    titleEn: 'Canelé',
    descBg: 'Бордоско сладкиш с тъмна карамелена коричка',
    descEn: 'Bordeaux pastry with dark caramel crust',
    price: '3.80',
    tag: null,
  },
  {
    id: 7,
    category: 'cake',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    titleBg: 'Торта Millionaire',
    titleEn: 'Millionaire Cake',
    descBg: 'Шоколад, карамел и хрупкав бретон',
    descEn: 'Chocolate, salted caramel, crispy breton',
    price: '',
    onRequest: true,
    tag: 'premium',
  },
  {
    id: 8,
    category: 'pastry',
    img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    titleBg: 'Chunky бисквити',
    titleEn: 'Chunky Cookies',
    descBg: 'Шоколадови парченца и морска сол',
    descEn: 'Chocolate chunks, flaked sea salt',
    price: '3.20',
    tag: null,
  },
  {
    id: 9,
    category: 'cake',
    img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80',
    titleBg: 'Сватбена торта',
    titleEn: 'Wedding Cake',
    descBg: 'По поръчка — елегантен дизайн',
    descEn: 'Custom order — elegant design',
    price: '',
    onRequest: true,
    tag: null,
  },
];

export function Gallery() {
  const { lang, t } = useLang();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: t.gallery.categories.all },
    { id: 'pastry', label: t.gallery.categories.pastries },
    { id: 'bread', label: t.gallery.categories.bread },
    { id: 'cake', label: t.gallery.categories.cakes },
    { id: 'eclair', label: lang === 'bg' ? 'Еклери' : 'Éclairs' },
  ];

  const filtered = activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory);

  const tagLabel = (tag: Product['tag']): string => {
    if (!tag) return '';
    if (lang === 'bg') {
      return { bestseller: 'Бестселър', new: 'Нов', premium: 'Премиум' }[tag];
    }
    return { bestseller: 'Bestseller', new: 'New', premium: 'Premium' }[tag];
  };

  const priceDisplay = (p: Product): string => {
    if (p.onRequest) return lang === 'bg' ? 'по заявка' : 'on request';
    return `${p.price} ${t.common.currency}`;
  };

  const filterLabel = lang === 'bg' ? 'Филтър' : 'Filter';
  const cantFindText = lang === 'bg' ? 'Не намирате каквото търсите?' : "Can't find what you're craving?";
  const askWhatsappText = lang === 'bg' ? 'Питай по WhatsApp' : 'Ask on WhatsApp';
  const title1 = lang === 'bg' ? 'Свежо' : 'Freshly';
  const titleItalic = lang === 'bg' ? 'изпечено' : 'baked';
  const title2 = lang === 'bg' ? 'тихо безупречно.' : 'quietly perfect.';
  const indexLabel = lang === 'bg' ? 'Индекс · 04' : 'Index · 04';
  const counterLabel = lang === 'bg' ? 'Витрината' : 'The Counter';
  const nineDesc = lang === 'bg'
    ? 'Девет продукта. Ръчно прегънато тесто, френско масло, single-origin шоколад. Натисни карта за пълната история.'
    : 'Nine products. Hand-folded dough, French butter, single-origin chocolate. Tap a card for the full story.';
  const priceLabel = lang === 'bg' ? 'Цена' : 'Price';
  const orderLabel = lang === 'bg' ? 'Поръчай' : 'Order';

  return (
    <section id="gallery" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-4 sm:px-6 lg:px-10">
        {/* Section head — editorial layout */}
        <ScrollReveal>
          <div className="mb-12 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
                <span className="h-px w-8 bg-chocolate/30" /> {indexLabel}
                <span className="h-px w-8 bg-chocolate/30" /> {counterLabel}
              </div>
              <h2 className="font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
                {title1} <span className="italic text-rose">{titleItalic}</span>,
                <br /> {title2}
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="text-sm leading-relaxed text-chocolate/65">
                {nineDesc}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Category pills */}
        <ScrollReveal delay={0.1}>
          <div className="mb-10 flex flex-wrap items-center gap-2 border-y border-chocolate/10 py-4">
            <span className="mr-2 text-[0.65rem] uppercase tracking-[0.25em] text-chocolate/40">{filterLabel}</span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                  activeCategory === cat.id
                    ? 'bg-chocolate text-cream shadow-warm'
                    : 'border border-chocolate/15 bg-transparent text-chocolate/70 hover:border-chocolate hover:text-chocolate'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Bento grid */}
        <div className="grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => {
              const isFeatured = product.featured && activeCategory === 'all';
              return (
                <motion.article
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected(product)}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-warm ${
                    isFeatured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                  }`}
                >
                  <div className={`relative w-full overflow-hidden ${isFeatured ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[5/4]'}`}>
                    <img
                      src={product.img}
                      alt={lang === 'bg' ? product.titleBg : product.titleEn}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/55 via-chocolate/10 to-transparent" />

                    {/* Top row */}
                    <div className="absolute inset-x-4 top-4 flex items-start justify-between">
                      {product.tag ? (
                        <span className="rounded-full bg-rose px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-cream shadow-sm">
                          {tagLabel(product.tag)}
                        </span>
                      ) : (
                        <span className="font-serif text-xs uppercase tracking-[0.3em] text-cream/80">
                          № {String(product.id).padStart(2, '0')}
                        </span>
                      )}
                      <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-bold text-chocolate backdrop-blur">
                        {priceDisplay(product)}
                      </span>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute inset-x-5 bottom-5 text-cream">
                      <h3 className={`font-serif font-bold leading-tight ${isFeatured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
                        {lang === 'bg' ? product.titleBg : product.titleEn}
                      </h3>
                      <div className="mt-2 flex items-end justify-between gap-4">
                        <p className="max-w-[80%] text-xs leading-relaxed text-cream/80 sm:text-sm">
                          {lang === 'bg' ? product.descBg : product.descEn}
                        </p>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-cream/70 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.2}>
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-chocolate/10 pt-10 sm:flex-row">
            <p className="font-serif text-lg italic text-chocolate/70 sm:text-xl">
              {cantFindText}
            </p>
            <a
              href="https://wa.me/359886666000"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-chocolate px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg"
            >
              {askWhatsappText}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Quick-view modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-chocolate/50 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-cream shadow-warm-lg md:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square md:aspect-auto md:h-full">
                <img src={selected.img} alt={lang === 'bg' ? selected.titleBg : selected.titleEn} className="h-full w-full object-cover" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-chocolate backdrop-blur transition-colors hover:bg-cream"
                  aria-label={t.common.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-chocolate/50">
                    № {String(selected.id).padStart(2, '0')} · {selected.category}
                  </div>
                  <h3 className="font-serif text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
                    {lang === 'bg' ? selected.titleBg : selected.titleEn}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-chocolate/65 sm:text-base">
                    {lang === 'bg' ? selected.descBg : selected.descEn}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-chocolate/10 pt-6">
                  <div>
                    <div className="text-[0.6rem] uppercase tracking-[0.22em] text-chocolate/50">{priceLabel}</div>
                    <div className="font-serif text-2xl font-bold text-chocolate">{priceDisplay(selected)}</div>
                  </div>
                  <a
                    href="https://wa.me/359886666000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-transform hover:-translate-y-0.5"
                  >
                    {orderLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
