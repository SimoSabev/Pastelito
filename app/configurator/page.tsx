'use client';

import { useLang } from '@/components/i18n/LangProvider';
import { ConfiguratorHero } from '@/components/landing/ConfiguratorHero';
import { SignatureGallery } from '@/components/landing/SignatureGallery';
import { Configurator } from '@/components/landing/Configurator';
import { MobileConfigurator } from '@/components/landing/MobileConfigurator';
import { CakeRender } from '@/components/landing/CakeRender';

export default function ConfiguratorPage() {
  const { lang } = useLang();
  return (
    <>
      <ConfiguratorHero lang={lang} />
      <SignatureGallery lang={lang} />
      <Configurator lang={lang} />
      <VariationsShowcase lang={lang} />
    </>
  );
}

function VariationsShowcase({ lang }: { lang: 'bg' | 'en' }) {
  return (
    <section id="studio" style={{
      background: 'var(--wine-deep)', color: 'var(--paper)',
      padding: '120px 0', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'overlay',
        backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
      }} />

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60,
          alignItems: 'end', marginBottom: 80,
        }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--rose-soft)', marginBottom: 16 }}>
              04 — {lang === 'bg' ? 'Ателие · варианти' : 'Studio · variations'}
            </div>
            <h2 style={{
              fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5.5vw, 76px)',
              lineHeight: 0.95, fontWeight: 400, letterSpacing: '-0.03em',
            }}>
              {lang === 'bg'
                ? <>Един <em style={{ color: 'var(--rose)', fontWeight: 400 }}>конфигуратор</em>,<br/>четири изпълнения.</>
                : <>One <em style={{ color: 'var(--rose)', fontWeight: 400 }}>configurator</em>,<br/>four executions.</>}
            </h2>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: 'rgba(255,252,246,0.7)', maxWidth: 460, justifySelf: 'end' }}>
            {lang === 'bg'
              ? 'Едни и същи стъпки, четири интерпретации: десктоп с поетапна логика, минималистична едноекранна версия, мобилен бутом-шийт и канто-стил с богата типография.'
              : 'The same steps, four interpretations: desktop step-flow, single-screen minimal, mobile bottom-sheet, and a maximalist editorial spread.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          {[
            { no: 'A', tag: lang === 'bg' ? 'СТЪПКОВ' : 'STEPPED',
              title: lang === 'bg' ? 'Десктоп с прогрес' : 'Desktop with progress',
              desc: lang === 'bg' ? 'Разделя избора на 5 стъпки. Намалява когнитивна тежест. Подходящ за нови клиенти.' : 'Splits into 5 steps. Lowers cognitive load. Best for first-time customers.',
              preview: <PreviewSnap variant="stepped" />, isMobile: false },
            { no: 'B', tag: lang === 'bg' ? 'ЕДИНИЧЕН ЕКРАН' : 'SINGLE SCREEN',
              title: lang === 'bg' ? 'Минимален едноекранен' : 'Minimal one-pager',
              desc: lang === 'bg' ? 'Всички контроли вдясно от тортата. За опитни купувачи и повторни поръчки.' : 'All controls right of the cake. For repeat buyers who know what they want.',
              preview: <PreviewSnap variant="oneshot" />, isMobile: false },
            { no: 'C', tag: lang === 'bg' ? 'МОБИЛЕН' : 'MOBILE',
              title: lang === 'bg' ? 'Bottom-sheet' : 'Bottom sheet',
              desc: lang === 'bg' ? 'Тортата заема горната половина, поръчката се сглобява в плъзгащ панел.' : 'Cake takes the top half, the order assembles in a pullable sheet.',
              preview: (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 0', transform: 'scale(0.55)', transformOrigin: 'center top' }}>
                  <MobileConfigurator lang={lang} />
                </div>
              ), isMobile: true },
            { no: 'D', tag: lang === 'bg' ? 'РЕДАКЦИОНЕН' : 'EDITORIAL',
              title: lang === 'bg' ? 'Богата типография' : 'Maximalist spread',
              desc: lang === 'bg' ? 'Тортата като списание-разворот; едри серифни заглавия, цветови сечения.' : 'Cake as magazine spread; oversized serif heads, color blocks.',
              preview: <PreviewSnap variant="editorial" />, isMobile: false },
          ].map((card, i) => (
            <div key={i} style={{
              background: 'rgba(255,252,246,0.04)',
              border: '1px solid rgba(255,252,246,0.12)',
              borderRadius: 24, overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
            }}>
              <div style={{
                padding: '20px 24px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center',
                borderBottom: '1px solid rgba(255,252,246,0.1)',
              }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: '50%',
                    border: '1.5px solid var(--rose)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--serif)', fontWeight: 500, color: 'var(--rose)',
                  }}>{card.no}</div>
                  <div>
                    <div className="eyebrow" style={{ color: 'var(--rose-soft)', fontSize: 9 }}>{card.tag}</div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 500, marginTop: 2 }}>{card.title}</div>
                  </div>
                </div>
              </div>
              <div style={{
                flex: 1, minHeight: card.isMobile ? 320 : 360,
                background: card.isMobile ? 'linear-gradient(160deg, var(--wine) 0%, var(--wine-deep) 100%)' : 'var(--cream)',
                position: 'relative', overflow: 'hidden',
                display: card.isMobile ? 'flex' : 'block',
                alignItems: 'flex-start', justifyContent: 'center',
              }}>
                {card.preview}
              </div>
              <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(255,252,246,0.1)' }}>
                <p style={{ fontSize: 13, lineHeight: 1.55, color: 'rgba(255,252,246,0.75)' }}>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreviewSnap({ variant }: { variant: 'stepped' | 'oneshot' | 'editorial' }) {
  if (variant === 'stepped') return (
    <div style={{ padding: 24, height: '100%', display: 'flex', gap: 16 }}>
      <div style={{ flex: 1, background: 'var(--cream-warm)', borderRadius: 14, position: 'relative', overflow: 'hidden' }}>
        <CakeRender shape="round" flavorId="pistachio" sizeId="md" topperId="flowers" scale={0.5} />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {[1,2,3,4,5].map(i => (
            <div key={i} style={{ height: 4, flex: i === 2 ? 2 : 1, background: i <= 2 ? 'var(--wine)' : 'var(--line)', borderRadius: 2 }} />
          ))}
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--wine)' }}>02 · Filling</div>
        {['Pistachio & rose', 'Vanilla & raspberry', 'Cocoa & hazelnut'].map((f, i) => (
          <div key={i} style={{
            padding: '10px 12px', background: i === 0 ? 'var(--wine)' : 'var(--paper)',
            color: i === 0 ? 'var(--paper)' : 'var(--ink)',
            borderRadius: 10, fontSize: 11, border: '1px solid var(--line)',
          }}>{f}</div>
        ))}
      </div>
    </div>
  );
  if (variant === 'oneshot') return (
    <div style={{ padding: 24, height: '100%', display: 'flex', gap: 12 }}>
      <div style={{ width: '40%', background: 'var(--cream-warm)', borderRadius: 12, position: 'relative', overflow: 'hidden' }}>
        <CakeRender shape="heart" flavorId="vanilla" sizeId="lg" topperId="gold" scale={0.45} />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--wine)' }}>All-in-one</div>
        {['Shape', 'Flavor', 'Size', 'Decor', 'Message'].map((l, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between',
            padding: '6px 10px', background: 'var(--paper)',
            borderRadius: 8, fontSize: 10, border: '1px solid var(--line)',
          }}>
            <span style={{ color: 'var(--muted)' }}>{l}</span>
            <span style={{ color: 'var(--wine)', fontWeight: 600 }}>·</span>
          </div>
        ))}
        <div style={{
          marginTop: 'auto', padding: '8px 12px',
          background: 'var(--rose)', color: 'var(--paper)',
          borderRadius: 999, fontSize: 9, letterSpacing: '0.18em',
          textTransform: 'uppercase', textAlign: 'center', fontWeight: 600,
        }}>Reserve · 96 BGN</div>
      </div>
    </div>
  );
  if (variant === 'editorial') return (
    <div style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        fontFamily: 'var(--serif)', fontSize: 56, fontWeight: 400,
        color: 'var(--wine)', lineHeight: 0.9, letterSpacing: '-0.03em',
      }}>
        Le<br/>
        <em style={{ color: 'var(--rose)' }}>Pavlova</em>
      </div>
      <div style={{ flex: 1, position: 'relative', marginTop: 8 }}>
        <CakeRender shape="round" flavorId="lemon" sizeId="lg" topperId="fruits" scale={0.5} />
        <div style={{
          position: 'absolute', top: 0, right: 0,
          fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)',
          letterSpacing: '0.2em', writingMode: 'vertical-rl',
        }}>N° 014 · MMXXVI · LEMON & BLUEBERRY</div>
      </div>
    </div>
  );
  return null;
}
