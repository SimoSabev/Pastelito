import Link from 'next/link';
import { MapPin, Phone, Clock } from 'lucide-react';

function DiamondLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-caramel" aria-hidden="true">
      <path d="M12 2L2 9l10 13L22 9 12 2z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-chocolate text-cream">
      {/* Top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-rose to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Column 1: Logo & tagline */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <DiamondLogo />
              <span className="font-serif font-bold text-2xl tracking-wide">Pastelito</span>
            </div>
            <p className="text-cream/65 text-sm leading-relaxed mb-6 max-w-xs">
              Автентични сладкиши и торти по поръчка от Варна. Приготвени с любов, свежи всеки ден.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/p/%D0%9F%D0%B0%D1%81%D1%82%D0%B5%D0%BB%D0%B8%D1%82%D0%BE-100082863578428/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose/80 transition-colors"
              >
                {/* Facebook */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/pastelito_varna/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose/80 transition-colors"
              >
                {/* Instagram */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://wa.me/359886666000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose/80 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.057 23.882l6.214-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.884 9.884 0 01-5.032-1.37l-.36-.214-3.733.873.938-3.622-.235-.373A9.868 9.868 0 012.1 12C2.1 6.534 6.534 2.1 12 2.1S21.9 6.534 21.9 12 17.466 21.9 12 21.9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Contact info */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-5">Контакти</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-caramel flex-shrink-0 mt-0.5" />
                <span className="text-cream/65 text-sm">
                  Пазар Орехето, обект 8<br />
                  ж.к. Младост II<br />
                  9020 Варна
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-caramel flex-shrink-0" />
                <span className="text-cream/65 text-sm">088 666 6XXX</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-caramel flex-shrink-0 mt-0.5" />
                <div className="text-cream/65 text-sm">
                  <div>Пон – Съб: 9:00 – 19:00</div>
                  <div>Неделя: 10:00 – 17:00</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Quick links + WhatsApp CTA */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-5">Бързи връзки</h3>
            <div className="flex flex-col gap-2.5 mb-8">
              <Link href="/" className="text-cream/65 text-sm hover:text-caramel transition-colors">
                Начало
              </Link>
              <Link href="/#gallery" className="text-cream/65 text-sm hover:text-caramel transition-colors">
                Меню
              </Link>
              <Link href="/#about" className="text-cream/65 text-sm hover:text-caramel transition-colors">
                За нас
              </Link>
              <Link href="/order" className="text-cream/65 text-sm hover:text-caramel transition-colors">
                Поръчай
              </Link>
              <Link href="/admin" className="text-cream/65 text-sm hover:text-caramel transition-colors">
                Администрация
              </Link>
            </div>

            {/* WhatsApp order CTA */}
            <a
              href="https://wa.me/359886666000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose hover:bg-rose/80 text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.847L.057 23.882l6.214-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.884 9.884 0 01-5.032-1.37l-.36-.214-3.733.873.938-3.622-.235-.373A9.868 9.868 0 012.1 12C2.1 6.534 6.534 2.1 12 2.1S21.9 6.534 21.9 12 17.466 21.9 12 21.9z" />
              </svg>
              Поръчай чрез WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/40 text-xs">
            © {new Date().getFullYear()} Pastelito Варна. Всички права запазени.
          </p>
          <p className="text-cream/30 text-xs">
            Изработено с ♥ за Пастелито
          </p>
        </div>
      </div>
    </footer>
  );
}
