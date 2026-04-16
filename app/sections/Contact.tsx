'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  MessageSquare,
  Send,
  User,
  Check,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const MAP_IMG =
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1400&q=80';

type ContactTile = {
  label: string;
  title: string;
  body: string;
  href?: string;
  icon: typeof MapPin;
  external?: boolean;
};

const tiles: ContactTile[] = [
  {
    label: 'Pazar Orehezo',
    title: 'Find us',
    body: 'Пазар Орехето, ж.к. Младост II, обект 8, 9020 Варна',
    href: 'https://maps.google.com/?q=Pazar+Orehezo+Varna',
    icon: MapPin,
    external: true,
  },
  {
    label: 'Every day until 19:00',
    title: 'Call us',
    body: '+359 888 66 66 00',
    href: 'tel:+359888666600',
    icon: Phone,
  },
  {
    label: 'Replies within 2h',
    title: 'Email us',
    body: 'hello@pastelito.bg',
    href: 'mailto:hello@pastelito.bg',
    icon: Mail,
  },
  {
    label: 'Closed Mondays',
    title: 'Open hours',
    body: 'Tue – Sat · 09:00–19:00\nSun · 10:00–17:00',
    icon: Clock,
  },
];

const socials = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/p/%D0%9F%D0%B0%D1%81%D1%82%D0%B5%D0%BB%D0%B8%D1%82%D0%BE-100082863578428/',
    abbr: 'FB',
  },
  { label: 'Instagram', href: 'https://www.instagram.com/pastelito_varna/', abbr: 'IG' },
  { label: 'WhatsApp', href: 'https://wa.me/359888666600', abbr: 'WA' },
];

export function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', contact: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative bg-cream">
      {/* HERO BAND */}
      <div className="mx-auto max-w-[92rem] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60"
            >
              <span className="h-px w-8 bg-chocolate/30" /> Contact · Index 05
              <span className="h-px w-8 bg-chocolate/30" /> Varna
            </motion.div>
            <h1 className="font-serif text-[clamp(2.75rem,10vw,7rem)] font-bold leading-[0.88] tracking-[-0.03em] text-chocolate">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                className="block"
              >
                Say <span className="italic text-rose">hello.</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="block"
              >
                We'll put the kettle on.
              </motion.span>
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              className="text-sm leading-relaxed text-chocolate/65 sm:text-base"
            >
              For custom orders, collaborations, or just to tell us which croissant won — we read
              every message.
            </motion.p>
          </div>
        </div>
      </div>

      {/* BENTO TILES */}
      <div className="mx-auto max-w-[92rem] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {tiles.map((t, i) => {
            const Icon = t.icon;
            const Tag = (t.href ? 'a' : 'div') as 'a' | 'div';
            return (
              <ScrollReveal key={t.title} delay={i * 0.05}>
                <Tag
                  {...(t.href
                    ? { href: t.href, target: t.external ? '_blank' : undefined, rel: 'noopener noreferrer' }
                    : {})}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-chocolate/10 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-warm sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-chocolate text-cream">
                      <Icon className="h-4 w-4" />
                    </span>
                    {t.href && (
                      <ArrowUpRight className="h-5 w-5 text-chocolate/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                    )}
                  </div>
                  <div className="mt-8">
                    <div className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/45">
                      {t.label}
                    </div>
                    <div className="mt-2 font-serif text-xl font-bold text-chocolate">{t.title}</div>
                    <div className="mt-2 whitespace-pre-line text-sm leading-relaxed text-chocolate/65">
                      {t.body}
                    </div>
                  </div>
                </Tag>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* FORM + MAP SPLIT */}
      <div className="mx-auto max-w-[92rem] px-4 pb-20 sm:px-6 sm:pb-28 lg:px-10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          {/* FORM */}
          <div className="relative overflow-hidden rounded-[2rem] border border-chocolate/10 bg-white p-6 sm:p-10 lg:p-12">
            <ScrollReveal>
              <div className="mb-8 flex items-end justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chocolate/60">
                    <span className="h-px w-8 bg-chocolate/30" /> Write to us
                  </div>
                  <h2 className="font-serif text-3xl font-bold leading-[0.95] tracking-[-0.02em] text-chocolate sm:text-4xl">
                    A short note.
                  </h2>
                </div>
                <MessageSquare className="h-8 w-8 shrink-0 text-rose" />
              </div>
            </ScrollReveal>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-start gap-4 rounded-3xl bg-cream p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chocolate text-cream">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-chocolate">Съобщението е пратено.</div>
                  <p className="mt-2 text-sm text-chocolate/65">
                    Ще отговорим в рамките на 2 часа (работно време).
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <ContactField icon={User} label="Име">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Иван Иванов"
                    autoComplete="name"
                    className="w-full rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <ContactField icon={Phone} label="Телефон или имейл">
                  <input
                    required
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                    placeholder="0888 123 456 · email@..."
                    className="w-full rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <ContactField icon={MessageSquare} label="Съобщение">
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Разкажете ни за повода, бройката, вкуса..."
                    className="w-full resize-none rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-chocolate px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg sm:w-auto"
                >
                  Пратете съобщение
                  <Send className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>

          {/* MAP / PHOTO */}
          <div className="relative flex flex-col gap-4 lg:gap-6">
            <div className="relative flex-1 overflow-hidden rounded-[2rem] border border-chocolate/10 bg-chocolate">
              <img src={MAP_IMG} alt="Varna" className="h-full min-h-[22rem] w-full object-cover opacity-85" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/90 via-chocolate/30 to-transparent" />

              {/* Pin */}
              <motion.div
                initial={{ scale: 0, y: -10 }}
                whileInView={{ scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
                className="absolute left-1/2 top-1/3 -translate-x-1/2"
              >
                <span className="relative flex h-16 w-16 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose/40" />
                  <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose text-cream shadow-warm-lg">
                    <MapPin className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                </span>
              </motion.div>

              {/* Address overlay */}
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3 text-cream sm:inset-x-8 sm:bottom-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="font-serif text-[0.6rem] uppercase tracking-[0.3em] opacity-80">Studio & shop</div>
                  <div className="mt-1 font-serif text-2xl font-bold leading-tight sm:text-3xl">
                    Pazar <span className="italic text-rose">Orehezo</span>
                  </div>
                  <div className="mt-1 text-xs text-cream/70 sm:text-sm">Младост II, обект 8 · 9020 Варна</div>
                </div>
                <a
                  href="https://maps.google.com/?q=Pazar+Orehezo+Varna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 self-start rounded-full border border-cream/30 bg-cream/10 px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] backdrop-blur transition-colors hover:bg-cream hover:text-chocolate sm:self-auto"
                >
                  Open map
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Socials row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col items-start justify-between overflow-hidden rounded-2xl border border-chocolate/10 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-chocolate"
                >
                  <span className="font-serif text-xl font-bold text-chocolate sm:text-2xl">
                    {s.abbr}
                  </span>
                  <div className="mt-4 flex w-full items-end justify-between">
                    <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/50">
                      {s.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-chocolate/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactField({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof User;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate/60">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      {children}
    </label>
  );
}
