'use client';

import { DICT, type Lang } from './pastelitoDict';

export function ConfiguratorHero({ lang }: { lang: Lang }) {
  const t = DICT[lang].hero;
  return (
    <section style={{
      position: 'relative', minHeight: '100vh', overflow: 'hidden',
      paddingTop: 100, paddingBottom: 80, background: 'var(--cream)',
    }}>
      <div style={{
        position: 'absolute', top: '14%', right: '-10%',
        width: 760, height: 880, borderRadius: '50%',
        background: 'var(--lavender-soft)', opacity: 0.55, zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '-12%', left: '-8%',
        width: 480, height: 480, borderRadius: '50%',
        background: 'var(--rose-soft)', opacity: 0.45, zIndex: 0,
      }} />

      <div style={{
        position: 'absolute', top: 84, left: 0, right: 0, zIndex: 5,
        overflow: 'hidden',
        borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)',
        background: 'rgba(255, 252, 246, 0.7)', backdropFilter: 'blur(10px)',
        padding: '12px 0',
      }}>
        <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marquee 38s linear infinite' }}>
          {[0, 1].map(i => (
            <span key={i} style={{ display: 'flex', gap: 40, paddingRight: 40 }}>
              {[
                lang === 'bg' ? 'РЪЧНА ИЗРАБОТКА' : 'HANDCRAFTED',
                lang === 'bg' ? 'ОТ 2019' : 'EST. 2019',
                lang === 'bg' ? 'УЛ. ОБОРИЩЕ 12 · ВАРНА' : '12 OBORISHTE ST · VARNA',
                lang === 'bg' ? 'ПЕЧЕМ ОТ 5:30' : 'BAKING SINCE 5:30 AM',
                lang === 'bg' ? 'ПРЕСНИ ДНЕВНО' : 'FRESH DAILY',
              ].map((m, j) => (
                <span key={j} style={{
                  display: 'flex', alignItems: 'center', gap: 40,
                  fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 500,
                  letterSpacing: '0.32em', color: 'var(--wine)',
                }}>
                  <span>{m}</span>
                  <span style={{ color: 'var(--rose)', fontSize: 14 }}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1440, margin: '0 auto', padding: '60px 40px 0',
        display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 50,
        alignItems: 'center',
      }}>
        <div className="fade-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
            <span style={{ height: 1, width: 40, background: 'var(--wine-soft)' }} />
            <span className="eyebrow" style={{ color: 'var(--wine)' }}>{t.eyebrow}</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(56px, 10vw, 152px)',
            fontWeight: 400, lineHeight: 0.88,
            letterSpacing: '-0.04em', color: 'var(--wine)',
          }}>
            {t.title1} <em style={{ color: 'var(--rose)', fontWeight: 400 }}>{t.title2}</em>
            <br />
            <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--wine-soft)' }}>{t.title3}</span>
            <br />
            {t.title4}<span style={{ color: 'var(--rose)' }}>.</span>
          </h1>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr auto', gap: 40,
            marginTop: 48, alignItems: 'end',
          }}>
            <p style={{ maxWidth: 380, fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', textWrap: 'pretty' }}>
              {t.desc}
            </p>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <a href="#configurator" style={{
                padding: '16px 26px', background: 'var(--wine)', color: 'var(--paper)',
                fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600,
                borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 10,
                textDecoration: 'none', boxShadow: 'var(--shadow-soft)', transition: 'all 0.3s',
              }}>{t.cta} ↗</a>
              <a href="#gallery" style={{
                padding: '16px 22px', fontSize: 11, letterSpacing: '0.22em',
                textTransform: 'uppercase', fontWeight: 600, color: 'var(--wine)',
                borderRadius: 999, border: '1px solid var(--line)',
                textDecoration: 'none', transition: 'all 0.3s',
              }}>{t.ghost}</a>
            </div>
          </div>

          <div style={{
            marginTop: 60, paddingTop: 28,
            borderTop: '1px solid var(--line)',
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24,
            maxWidth: 640,
          }}>
            {[
              { k: '4.9', l: lang === 'bg' ? 'Google рейтинг' : 'Google rating', s: '★★★★★' },
              { k: '6+',  l: lang === 'bg' ? 'години' : 'years', s: lang === 'bg' ? 'от 2019' : 'since 2019' },
              { k: '38',  l: lang === 'bg' ? 'торти в каталога' : 'cakes in the catalogue', s: lang === 'bg' ? 'нови всяка седмица' : 'new every week' },
              { k: '48ч', l: lang === 'bg' ? 'производство' : 'lead time', s: lang === 'bg' ? 'след потвърждение' : 'after confirmation' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{
                  fontFamily: 'var(--serif)', fontSize: 38, fontWeight: 500,
                  color: 'var(--wine)', lineHeight: 1, letterSpacing: '-0.02em',
                }}>{s.k}</div>
                <div style={{ fontSize: 11, marginTop: 8, color: 'var(--muted)' }}>{s.l}</div>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: 9, marginTop: 4,
                  color: 'var(--rose)', letterSpacing: '0.06em',
                }}>{s.s}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'relative', height: 660 }}>
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: '85%', height: '78%', borderRadius: 24,
            overflow: 'hidden', boxShadow: 'var(--shadow-warm)',
          }}>
            { }
            <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
              alt="Cake hero"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 50%, rgba(90,31,46,0.45))',
            }} />
            <div style={{
              position: 'absolute', top: 20, left: 20,
              padding: '8px 14px', background: 'var(--paper)',
              borderRadius: 999, fontSize: 10, fontWeight: 500,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--wine)', fontFamily: 'var(--mono)',
            }}>{lang === 'bg' ? 'днес · No 014' : 'today · No 014'}</div>
            <div style={{
              position: 'absolute', bottom: 24, left: 24, right: 24,
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
              color: 'var(--paper)',
            }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 500 }}>
                Pavlova de framboise
              </div>
              <div style={{
                background: 'var(--paper)', color: 'var(--wine)',
                padding: '8px 14px', borderRadius: 999,
                fontFamily: 'var(--serif)', fontSize: 14, fontWeight: 600,
              }}>54 {lang === 'bg' ? 'лв' : 'BGN'}</div>
            </div>
          </div>

          <div style={{
            position: 'absolute', bottom: 30, left: -10,
            width: '50%', height: '38%', borderRadius: 20,
            overflow: 'hidden', border: '6px solid var(--paper)',
            boxShadow: 'var(--shadow-warm)', transform: 'rotate(-4deg)',
          }}>
            { }
            <img src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80"
              alt="Croissant"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div style={{
              position: 'absolute', bottom: 12, left: 12,
              padding: '6px 12px', background: 'var(--wine)',
              borderRadius: 999, fontSize: 9, fontWeight: 600,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--paper)', fontFamily: 'var(--mono)',
            }}>★ {lang === 'bg' ? 'хит' : 'best-seller'}</div>
          </div>

          <div style={{
            position: 'absolute', top: 20, left: 30,
            width: 130, height: 130,
            animation: 'spin-slow 28s linear infinite',
          }}>
            <svg viewBox="0 0 130 130" width="130" height="130">
              <defs>
                <path id="cp" d="M 65, 65 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />
              </defs>
              <circle cx="65" cy="65" r="63" fill="var(--lavender)" opacity="0.85" />
              <text fill="var(--wine)" style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.32em', fontWeight: 600 }}>
                <textPath href="#cp">PASTELITO · KAFE · SLADKARNICA · VARNA · </textPath>
              </text>
              <circle cx="65" cy="65" r="6" fill="var(--rose)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
