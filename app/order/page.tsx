'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Check,
  Calendar,
  User,
  Phone,
  Mail,
  Package,
  Truck,
  Store,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

type CakeType = {
  id: string;
  title: string;
  desc: string;
  img: string;
  from: string;
};

const cakeTypes: CakeType[] = [
  {
    id: 'custom',
    title: 'По поръчка',
    desc: 'Уникална торта по ваша идея',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    from: 'от 45 лв',
  },
  {
    id: 'wedding',
    title: 'Сватбена',
    desc: 'Елегантна за вашия празник',
    img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80',
    from: 'от 180 лв',
  },
  {
    id: 'birthday',
    title: 'Рожден ден',
    desc: 'Празнична торта с украса',
    img: 'https://images.unsplash.com/photo-1586985289906-406988974504?auto=format&fit=crop&w=800&q=80',
    from: 'от 38 лв',
  },
  {
    id: 'kids',
    title: 'Детска',
    desc: 'С любими герои',
    img: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=800&q=80',
    from: 'от 42 лв',
  },
  {
    id: 'eclairs',
    title: 'Еклерова',
    desc: 'Класическа еклерова наслада',
    img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=800&q=80',
    from: 'от 28 лв',
  },
  {
    id: 'dietary',
    title: 'Диетична',
    desc: 'Без захар или глутен',
    img: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80',
    from: 'от 48 лв',
  },
];

const steps = [
  { n: '01', label: 'Изберете' },
  { n: '02', label: 'Детайли' },
  { n: '03', label: 'Контакт' },
];

export default function OrderWizard() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    cakeType: '',
    quantity: '1',
    deliveryDate: '',
    deliveryMethod: 'pickup',
    notes: '',
    name: '',
    phone: '',
    email: '',
  });

  const updateForm = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const selectedCake = cakeTypes.find((c) => c.id === formData.cakeType);
  const progress = (step / 3) * 100;

  const canNext =
    (step === 1 && !!formData.cakeType) ||
    (step === 2 && !!formData.deliveryDate) ||
    step === 3;

  const canSubmit = !!formData.name && !!formData.phone;

  const nextStep = () => step < 3 && canNext && setStep(step + 1);
  const prevStep = () => step > 1 && setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setStep(1);
      setFormData({
        cakeType: '',
        quantity: '1',
        deliveryDate: '',
        deliveryMethod: 'pickup',
        notes: '',
        name: '',
        phone: '',
        email: '',
      });
    }, 4500);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-[calc(100svh-5rem)] items-center justify-center bg-cream px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="w-full max-w-xl text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full bg-chocolate text-cream"
          >
            <Check className="h-10 w-10" strokeWidth={2.5} />
          </motion.div>
          <div className="mb-5 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/50">
            <span className="h-px w-8 bg-chocolate/30" /> Потвърдено
            <span className="h-px w-8 bg-chocolate/30" />
          </div>
          <h2 className="font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-chocolate">
            Поръчката е <span className="italic text-rose">приета</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-chocolate/65">
            Благодарим ви. Ще се свържем с вас в рамките на 2 часа за потвърждение и финална цена.
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-chocolate/20 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-chocolate transition-colors hover:border-chocolate"
          >
            <ArrowLeft className="h-4 w-4" /> Към началото
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100svh-5rem)] overflow-hidden bg-cream">
      <div className="mx-auto max-w-[92rem] px-4 py-10 pb-32 sm:px-6 sm:py-14 lg:px-10 lg:pb-16">
        {/* Header */}
        <div className="mb-10 grid grid-cols-12 items-end gap-6 sm:mb-14">
          <div className="col-span-12 md:col-span-7">
            <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
              <span className="h-px w-8 bg-chocolate/30" />
              <span>Order · Step {step}/3</span>
              <span className="h-px w-8 bg-chocolate/30" />
            </div>
            <h1 className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.02em] text-chocolate">
              Create an <span className="italic text-rose">order</span>,
              <br /> we'll take it from here.
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-chocolate/65">
              Three steps. Two minutes. A baker will WhatsApp you within two hours with a final price
              and pickup window.
            </p>
          </div>
        </div>

        {/* Progress ribbon */}
        <div className="mb-10">
          <div className="relative h-[2px] w-full bg-chocolate/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-chocolate"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: EASE }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            {steps.map((s, i) => {
              const isActive = step === i + 1;
              const isDone = step > i + 1;
              return (
                <button
                  key={s.n}
                  onClick={() => isDone && setStep(i + 1)}
                  disabled={!isDone}
                  className="group flex flex-col items-start text-left"
                >
                  <span
                    className={cn(
                      'font-serif text-xs tracking-wide transition-colors sm:text-sm',
                      isActive ? 'text-rose' : isDone ? 'text-chocolate' : 'text-chocolate/40'
                    )}
                  >
                    №{s.n}
                  </span>
                  <span
                    className={cn(
                      'text-[0.6rem] font-semibold uppercase tracking-[0.22em] transition-colors sm:text-xs',
                      isActive ? 'text-chocolate' : 'text-chocolate/50'
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step content */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.section
                key="s1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <div className="mb-6 flex items-end justify-between">
                  <h2 className="font-serif text-2xl font-bold text-chocolate sm:text-3xl">
                    What are we baking?
                  </h2>
                  <span className="text-[0.65rem] uppercase tracking-[0.22em] text-chocolate/40">
                    Select one
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                  {cakeTypes.map((type, i) => {
                    const active = formData.cakeType === type.id;
                    return (
                      <motion.button
                        key={type.id}
                        type="button"
                        onClick={() => updateForm('cakeType', type.id)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          'group relative overflow-hidden rounded-3xl text-left transition-all',
                          active
                            ? 'ring-2 ring-chocolate ring-offset-4 ring-offset-cream'
                            : 'ring-1 ring-chocolate/10'
                        )}
                      >
                        <div className="relative aspect-[5/4] w-full overflow-hidden">
                          <img
                            src={type.img}
                            alt={type.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-chocolate/20 to-transparent" />
                          <span
                            className={cn(
                              'absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur transition-all',
                              active ? 'bg-rose text-cream' : 'bg-cream/85 text-chocolate/0 group-hover:text-chocolate/40'
                            )}
                          >
                            <Check className="h-4 w-4" strokeWidth={3} />
                          </span>
                          <div className="absolute inset-x-4 bottom-3 text-cream">
                            <div className="font-serif text-[0.65rem] uppercase tracking-[0.22em] opacity-80">
                              {type.from}
                            </div>
                            <div className="mt-0.5 font-serif text-xl font-bold leading-tight">
                              {type.title}
                            </div>
                            <div className="mt-1 text-[0.7rem] text-cream/80">{type.desc}</div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {step === 2 && (
              <motion.section
                key="s2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10"
              >
                <div className="space-y-8">
                  <div>
                    <h2 className="mb-6 font-serif text-2xl font-bold text-chocolate sm:text-3xl">
                      Delivery details
                    </h2>

                    <div className="space-y-5">
                      <Field icon={Package} label="Брой / порции">
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          value={formData.quantity}
                          onChange={(e) => updateForm('quantity', e.target.value)}
                          className="w-full rounded-2xl border border-chocolate/15 bg-white px-4 py-4 font-serif text-lg text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                        />
                      </Field>

                      <Field icon={Calendar} label="Дата за доставка">
                        <input
                          type="date"
                          value={formData.deliveryDate}
                          onChange={(e) => updateForm('deliveryDate', e.target.value)}
                          className="w-full rounded-2xl border border-chocolate/15 bg-white px-4 py-4 font-serif text-lg text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                        />
                      </Field>

                      <Field icon={Truck} label="Начин на получаване">
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { v: 'pickup', l: 'Вземане', icon: Store },
                            { v: 'delivery', l: 'Доставка', icon: Truck },
                          ].map(({ v, l, icon: Icon }) => {
                            const active = formData.deliveryMethod === v;
                            return (
                              <button
                                key={v}
                                type="button"
                                onClick={() => updateForm('deliveryMethod', v)}
                                className={cn(
                                  'inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-sm font-semibold transition-all',
                                  active
                                    ? 'border-chocolate bg-chocolate text-cream shadow-warm'
                                    : 'border-chocolate/15 bg-white text-chocolate hover:border-chocolate'
                                )}
                              >
                                <Icon className="h-4 w-4" />
                                {l}
                              </button>
                            );
                          })}
                        </div>
                      </Field>

                      <Field icon={MessageSquare} label="Допълнителни бележки">
                        <textarea
                          rows={4}
                          value={formData.notes}
                          onChange={(e) => updateForm('notes', e.target.value)}
                          placeholder="Алергии, декорация, надпис..."
                          className="w-full resize-none rounded-2xl border border-chocolate/15 bg-white px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                        />
                      </Field>
                    </div>
                  </div>
                </div>

                {/* Selection summary */}
                {selectedCake && (
                  <aside className="lg:sticky lg:top-32">
                    <div className="overflow-hidden rounded-3xl border border-chocolate/10 bg-white">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={selectedCake.img}
                          alt={selectedCake.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-chocolate/50 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate backdrop-blur">
                          Избрано
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="font-serif text-xl font-bold text-chocolate">
                          {selectedCake.title}
                        </div>
                        <p className="mt-1 text-sm text-chocolate/60">{selectedCake.desc}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-chocolate/10 pt-4 text-xs">
                          <span className="text-chocolate/50">Начална цена</span>
                          <span className="font-serif text-base font-bold text-chocolate">
                            {selectedCake.from}
                          </span>
                        </div>
                      </div>
                    </div>
                  </aside>
                )}
              </motion.section>
            )}

            {step === 3 && (
              <motion.section
                key="s3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10"
              >
                <form id="order-form" onSubmit={handleSubmit} className="space-y-8">
                  <h2 className="font-serif text-2xl font-bold text-chocolate sm:text-3xl">
                    Your contact
                  </h2>

                  <div className="space-y-5">
                    <Field icon={User} label="Име и фамилия" required>
                      <input
                        required
                        value={formData.name}
                        onChange={(e) => updateForm('name', e.target.value)}
                        placeholder="Иван Иванов"
                        autoComplete="name"
                        className="w-full rounded-2xl border border-chocolate/15 bg-white px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                      />
                    </Field>
                    <Field icon={Phone} label="Телефон" required>
                      <input
                        required
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => updateForm('phone', e.target.value)}
                        placeholder="0888 123 456"
                        className="w-full rounded-2xl border border-chocolate/15 bg-white px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                      />
                    </Field>
                    <Field icon={Mail} label="Имейл (незадължително)">
                      <input
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => updateForm('email', e.target.value)}
                        placeholder="email@example.com"
                        className="w-full rounded-2xl border border-chocolate/15 bg-white px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:ring-2 focus:ring-chocolate/10"
                      />
                    </Field>
                  </div>
                </form>

                {/* Summary card */}
                <aside className="lg:sticky lg:top-32">
                  <div className="overflow-hidden rounded-3xl border border-chocolate/10 bg-white">
                    {selectedCake && (
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={selectedCake.img}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-chocolate/60 to-transparent" />
                        <div className="absolute inset-x-4 bottom-4 text-cream">
                          <div className="font-serif text-[0.6rem] uppercase tracking-[0.3em] opacity-80">
                            Summary
                          </div>
                          <div className="font-serif text-2xl font-bold">
                            {selectedCake.title}
                          </div>
                        </div>
                      </div>
                    )}
                    <dl className="divide-y divide-chocolate/10 text-sm">
                      <SumRow k="Брой" v={formData.quantity} />
                      <SumRow k="Дата" v={formData.deliveryDate || '—'} />
                      <SumRow
                        k="Метод"
                        v={formData.deliveryMethod === 'pickup' ? 'Вземане' : 'Доставка'}
                      />
                      {formData.notes && <SumRow k="Бележки" v={formData.notes} multiline />}
                    </dl>
                    <div className="flex items-start gap-3 border-t border-chocolate/10 bg-cream/50 p-5">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
                      <p className="text-[0.7rem] leading-relaxed text-chocolate/65">
                        Цената е ориентировъчна. Ще ви пишем по WhatsApp с финалната сума и час
                        за вземане.
                      </p>
                    </div>
                  </div>
                </aside>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Sticky action bar — mobile-first */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-chocolate/10 bg-cream/92 px-4 py-3 backdrop-blur sm:px-6 lg:static lg:border-0 lg:bg-transparent lg:pb-12 lg:pt-0 lg:backdrop-blur-none">
        <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-3 lg:px-4">
          <button
            type="button"
            onClick={prevStep}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border border-chocolate/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate transition-colors hover:border-chocolate',
              step === 1 && 'invisible'
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Назад</span>
          </button>

          <div className="hidden font-serif text-sm italic text-chocolate/50 sm:block">
            Step {step} of 3
          </div>

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={!canNext}
              className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:px-7 sm:py-4"
            >
              Напред
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
            </button>
          ) : (
            <button
              form="order-form"
              type="submit"
              disabled={!canSubmit}
              className="group inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:px-7 sm:py-4"
            >
              Изпрати
              <Check className="h-4 w-4" strokeWidth={3} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  required,
  children,
}: {
  icon: typeof User;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate/60">
        <Icon className="h-3.5 w-3.5" />
        {label}
        {required && <span className="text-rose">*</span>}
      </span>
      {children}
    </label>
  );
}

function SumRow({ k, v, multiline }: { k: string; v: string; multiline?: boolean }) {
  return (
    <div className={cn('flex gap-4 px-5 py-3', multiline && 'flex-col')}>
      <dt className="shrink-0 text-[0.65rem] uppercase tracking-[0.22em] text-chocolate/45">
        {k}
      </dt>
      <dd className="flex-1 text-right font-serif text-sm font-semibold text-chocolate sm:text-base">
        {multiline ? <span className="block text-left text-sm font-normal text-chocolate/70">{v}</span> : v}
      </dd>
    </div>
  );
}
