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
import { useLang } from '@/components/i18n/LangProvider';

const EASE = [0.22, 1, 0.36, 1] as const;

const MAP_IMG =
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1400&q=80';

export function Contact() {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', contact: '', message: '' });
    }, 4000);
  };

  const tiles = [
    { key: 'find', icon: MapPin, href: 'https://maps.google.com/?q=Pazar+Orehezo+Varna', external: true },
    { key: 'call', icon: Phone, href: 'tel:+359888666600' },
    { key: 'email', icon: Mail, href: 'mailto:hello@pastelito.bg' },
    { key: 'hours', icon: Clock },
  ] as const;

  const socials = [
    { label: 'Facebook', href: 'https://www.facebook.com/p/%D0%9F%D0%B0%D1%81%D1%82%D0%B5%D0%BB%D0%B8%D1%82%D0%BE-100082863578428/', abbr: 'FB' },
    { label: 'Instagram', href: 'https://www.instagram.com/pastelito_varna/', abbr: 'IG' },
    { label: 'WhatsApp', href: 'https://wa.me/359888666600', abbr: 'WA' },
  ];

  const writeToUs = lang === 'bg' ? 'Пиши ни' : 'Write to us';
  const shortNote = lang === 'bg' ? 'Кратко съобщение.' : 'A short note.';
  const studioLabel = lang === 'bg' ? 'Ателие и магазин' : 'Studio & shop';
  const openMap = lang === 'bg' ? 'Отвори картата' : 'Open map';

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
              <span className="h-px w-8 bg-chocolate/30" /> {t.contact.index}
              <span className="h-px w-8 bg-chocolate/30" /> Varna
            </motion.div>
            <h1 className="font-serif text-[clamp(2.75rem,10vw,7rem)] font-bold leading-[0.88] tracking-[-0.03em] text-chocolate">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                className="block"
              >
                {t.contact.title1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="block italic text-rose"
              >
                {t.contact.title2}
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
              {t.contact.description}
            </motion.p>
          </div>
        </div>
      </div>

      {/* BENTO TILES */}
      <div className="mx-auto max-w-[92rem] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            const href = 'href' in tile ? tile.href : undefined;
            const external = 'external' in tile ? tile.external : false;
            const info = t.contact.tiles[tile.key];
            const Tag = (href ? 'a' : 'div') as 'a' | 'div';
            return (
              <ScrollReveal key={tile.key} delay={i * 0.05}>
                <Tag
                  {...(href
                    ? { href, target: external ? '_blank' : undefined, rel: 'noopener noreferrer' }
                    : {})}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-chocolate/10 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-warm sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-chocolate text-cream">
                      <Icon className="h-4 w-4" />
                    </span>
                    {href && (
                      <ArrowUpRight className="h-5 w-5 text-chocolate/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                    )}
                  </div>
                  <div className="mt-8">
                    <div className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/45">
                      {info.action}
                    </div>
                    <div className="mt-2 font-serif text-xl font-bold text-chocolate">{info.label}</div>
                    <div className="mt-2 whitespace-pre-line text-sm leading-relaxed text-chocolate/65">
                      {info.value}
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
                    <span className="h-px w-8 bg-chocolate/30" /> {writeToUs}
                  </div>
                  <h2 className="font-serif text-3xl font-bold leading-[0.95] tracking-[-0.02em] text-chocolate sm:text-4xl">
                    {shortNote}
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
                  <div className="font-serif text-2xl font-bold text-chocolate">{t.contact.success1}</div>
                  <p className="mt-2 text-sm text-chocolate/65">
                    {t.contact.success2}
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <ContactField icon={User} label={t.contact.fields.name}>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder={t.contact.fields.namePlaceholder}
                    autoComplete="name"
                    className="w-full rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <ContactField icon={Phone} label={t.contact.fields.contact}>
                  <input
                    required
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                    placeholder={t.contact.fields.contactPlaceholder}
                    className="w-full rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <ContactField icon={MessageSquare} label={t.contact.fields.message}>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder={t.contact.fields.messagePlaceholder}
                    className="w-full resize-none rounded-2xl border border-chocolate/15 bg-cream/40 px-4 py-4 text-base text-chocolate outline-none transition-all focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-chocolate/10"
                  />
                </ContactField>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-chocolate px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-cream shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lg sm:w-auto"
                >
                  {t.contact.submit}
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
                  <div className="font-serif text-[0.6rem] uppercase tracking-[0.3em] opacity-80">{studioLabel}</div>
                  <div className="mt-1 font-serif text-2xl font-bold leading-tight sm:text-3xl">
                    Pazar <span className="italic text-rose">Orehezo</span>
                  </div>
                  <div className="mt-1 text-xs text-cream/70 sm:text-sm">{t.contact.mapSubtitle}</div>
                </div>
                <a
                  href="https://maps.google.com/?q=Pazar+Orehezo+Varna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 self-start rounded-full border border-cream/30 bg-cream/10 px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] backdrop-blur transition-colors hover:bg-cream hover:text-chocolate sm:self-auto"
                >
                  {openMap}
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
