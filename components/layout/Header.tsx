'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', labelBg: 'Начало', labelEn: 'Home' },
  { href: '/menu', labelBg: 'Меню', labelEn: 'Menu' },
  { href: '/order', labelBg: 'Поръчка', labelEn: 'Order' },
  { href: '/about', labelBg: 'За нас', labelEn: 'About' },
  { href: '/contact', labelBg: 'Контакти', labelEn: 'Contact' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function DiamondLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L2 9l10 13L22 9 12 2z" />
    </svg>
  );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'bg' | 'en'>('bg');

  const { scrollY } = useScroll();
  const padY = useTransform(scrollY, [0, 120], ['1.25rem', '0.65rem']);
  const blur = useTransform(scrollY, [0, 120], ['blur(0px)', 'blur(14px)']);
  const bg = useTransform(
    scrollY,
    [0, 120],
    ['rgba(255, 248, 242, 0)', 'rgba(255, 248, 242, 0.82)']
  );
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 0.08]);
  const logoScale = useTransform(scrollY, [0, 120], [1, 0.92]);

  return (
    <motion.header
      style={{ paddingTop: padY, paddingBottom: padY, backdropFilter: blur, backgroundColor: bg }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        aria-hidden
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-chocolate"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <motion.div
              style={{ scale: logoScale }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex items-center gap-2.5"
            >
              <DiamondLogo className="w-6 h-6 text-chocolate transition-transform duration-500 group-hover:rotate-12" />
              <span className="font-serif text-2xl font-bold tracking-wide text-chocolate">
                Pastelito
              </span>
              <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-rose transition-transform duration-500 group-hover:scale-150" />
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.06, duration: 0.6, ease: EASE }}
              >
                <Link
                  href={link.href}
                  className="group relative text-sm font-medium tracking-wide text-chocolate/80 transition-colors hover:text-chocolate"
                >
                  {language === 'bg' ? link.labelBg : link.labelEn}
                  <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-chocolate transition-all duration-500 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
              className="hidden sm:flex items-center gap-0.5 bg-chocolate/5 rounded-full p-1"
            >
              {(['bg', 'en'] as const).map((lng) => (
                <button
                  key={lng}
                  onClick={() => setLanguage(lng)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-semibold transition-all',
                    language === lng
                      ? 'bg-chocolate text-cream shadow-sm'
                      : 'text-chocolate hover:bg-chocolate/10'
                  )}
                >
                  {lng === 'bg' ? 'БГ' : 'EN'}
                </button>
              ))}
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.6, ease: EASE }}
              whileHover={{ y: -2 }}
              href="https://wa.me/359886666000"
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-chocolate px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream shadow-warm transition-shadow hover:shadow-warm-lg"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.057 23.882l6.214-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.884 9.884 0 01-5.032-1.37l-.36-.214-3.733.873.938-3.622-.235-.373A9.868 9.868 0 012.1 12C2.1 6.534 6.534 2.1 12 2.1S21.9 6.534 21.9 12 17.466 21.9 12 21.9z" />
              </svg>
              <span>{language === 'bg' ? 'Поръчай' : 'Order'}</span>
              <span className="transition-transform duration-500 group-hover:translate-x-0.5">→</span>
            </motion.a>

            <button
              className="md:hidden rounded-lg p-2 text-chocolate transition-colors hover:bg-chocolate/5"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="md:hidden overflow-hidden"
            >
              <div className="mt-4 rounded-2xl border-t border-chocolate/10 bg-cream/98 px-4 pb-4 pt-4 shadow-warm">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        className="block border-b border-chocolate/5 py-2.5 font-medium text-chocolate/80 last:border-0 hover:text-chocolate"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {language === 'bg' ? link.labelBg : link.labelEn}
                      </Link>
                    </motion.div>
                  ))}
                  <a
                    href="https://wa.me/359886666000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 rounded-full bg-chocolate py-3 font-semibold text-cream"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.057 23.882l6.214-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.884 9.884 0 01-5.032-1.37l-.36-.214-3.733.873.938-3.622-.235-.373A9.868 9.868 0 012.1 12C2.1 6.534 6.534 2.1 12 2.1S21.9 6.534 21.9 12 17.466 21.9 12 21.9z" />
                    </svg>
                    {language === 'bg' ? 'Поръчай чрез WhatsApp' : 'Order via WhatsApp'}
                  </a>

                  <div className="flex items-center gap-2 pt-3">
                    <span className="text-xs font-medium text-chocolate/50">Език:</span>
                    {(['bg', 'en'] as const).map((lng) => (
                      <button
                        key={lng}
                        onClick={() => setLanguage(lng)}
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-semibold transition-all',
                          language === lng
                            ? 'bg-chocolate text-cream'
                            : 'bg-chocolate/10 text-chocolate'
                        )}
                      >
                        {lng === 'bg' ? 'БГ' : 'EN'}
                      </button>
                    ))}
                  </div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
