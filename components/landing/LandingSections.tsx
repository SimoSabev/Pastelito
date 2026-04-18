'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { CakeRender, type FlavorId, type TopperId, type ShapeId } from './CakeRender';
import { useSectionProgress, smooth } from './LandingHero';
import type { Lang } from './pastelitoDict';

export function DifferenceSection({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement | null>(null);
  const p = useSectionProgress(ref);
  const splitP = smooth(p * 2.5 - 0.2);
  const badFade = 1 - smooth(p * 2 - 0.5);
  const goodScale = smooth(p * 2 - 0.6);

  return (
    <section ref={ref} style={{
      background: 'var(--wine-deep)', color: 'var(--paper)',
      padding: '140px 0', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.05, mixBlendMode: 'overlay',
        backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
      }} />

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: 'var(--rose-soft)', marginBottom: 18 }}>
            01 — {lang === 'bg' ? 'РАЗЛИКАТА' : 'THE DIFFERENCE'}
          </div>
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(48px, 7vw, 108px)',
            fontWeight: 400, lineHeight: 0.92, letterSpacing: '-0.03em',
          }}>
            {lang === 'bg'
              ? <>Фондан vs <em style={{ color: 'var(--rose)', fontWeight: 400 }}>шоколадов</em> майстор.</>
              : <>Fondant vs <em style={{ color: 'var(--rose)', fontWeight: 400 }}>chocolate</em> master.</>}
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.65, maxWidth: 620, margin: '22px auto 0', color: 'rgba(255,252,246,0.7)' }}>
            {lang === 'bg'
              ? 'Ние никога не правим торти с фондан. Той изглежда красиво, но никой не го яде — всички го махат на чинията. Вместо това използваме майстор стил с ганаш и шоколадови плочки.'
              : 'We never use fondant. It looks pristine but nobody eats it — everyone leaves it on the plate. We paint with ganache and chocolate leaves instead.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center', minHeight: 440 }}>
          <div style={{
            position: 'relative', height: 400,
            transform: `translateX(${-splitP * 40}px)`,
            opacity: badFade,
            transition: 'transform 0.2s linear',
          }}>
            <div style={{
              position: 'absolute', top: 20, right: 20,
              fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em',
              color: 'rgba(255,252,246,0.5)',
            }}>× {lang === 'bg' ? 'ПРЕДИ' : 'BEFORE'}</div>
            <div style={{
              position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%)',
              width: 260, height: 200,
              background: 'linear-gradient(180deg, #F5E6EE 0%, #E8D1DC 60%, #D8BECA 100%)',
              borderRadius: '50% / 30%',
              boxShadow: 'inset 0 -12px 24px rgba(0,0,0,0.1), 0 20px 50px -10px rgba(0,0,0,0.4)',
              filter: `blur(${badFade < 0.3 ? (0.3 - badFade) * 10 : 0}px)`,
            }}>
              <div style={{
                position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                width: 36, height: 36, background: '#E8A8C4', borderRadius: '50%',
                boxShadow: 'inset -4px -4px 8px rgba(0,0,0,0.15)',
              }} />
            </div>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${20 + i * 6}%`,
                bottom: `${20 + (i % 3) * 20}%`,
                width: 8 + (i % 4) * 3, height: 8 + (i % 4) * 3,
                background: '#D8BECA', borderRadius: '50%',
                opacity: splitP > 0.3 ? splitP * 0.8 : 0,
                transform: `translate(${(i - 6) * 12 * splitP}px, ${splitP * 80}px) rotate(${splitP * 360 * (i % 2 ? 1 : -1)}deg)`,
                transition: 'all 0.3s linear',
              }} />
            ))}
            <div style={{
              position: 'absolute', bottom: 20, left: 20, right: 20,
              display: 'flex', gap: 20, justifyContent: 'center',
            }}>
              {[
                { l: lang === 'bg' ? 'ВКУС' : 'TASTE', v: '2/10' },
                { l: lang === 'bg' ? 'ТЕГЛО' : 'WEIGHT', v: '+35%' },
                { l: lang === 'bg' ? 'ИЗЯДЕНО' : 'EATEN', v: '40%' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(255,252,246,0.4)' }}>{s.l}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: '#E8A8C4', marginTop: 4 }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            position: 'relative', height: 400,
            transform: `translateX(${splitP * 40}px) scale(${0.7 + goodScale * 0.3})`,
            transition: 'transform 0.2s linear',
          }}>
            <div style={{
              position: 'absolute', top: 20, left: 20,
              fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em',
              color: 'var(--rose-soft)',
            }}>✦ {lang === 'bg' ? 'СЕГА' : 'NOW'}</div>
            <div style={{ position: 'absolute', inset: 0 }}>
              <CakeRender shape="round" flavorId="cocoa" sizeId="lg" topperId="gold" message="" scale={1.0} />
            </div>
            <div style={{
              position: 'absolute', bottom: 20, left: 20, right: 20,
              display: 'flex', gap: 20, justifyContent: 'center',
            }}>
              {[
                { l: lang === 'bg' ? 'ВКУС' : 'TASTE', v: '10/10' },
                { l: lang === 'bg' ? 'ТЕГЛО' : 'WEIGHT', v: lang === 'bg' ? 'истинско' : 'real' },
                { l: lang === 'bg' ? 'ИЗЯДЕНО' : 'EATEN', v: '100%' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(255,252,246,0.4)' }}>{s.l}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--rose)', marginTop: 4 }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AssemblySection({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement | null>(null);
  const p = useSectionProgress(ref);
  const stages = [
    { label: lang === 'bg' ? '01 Основа'    : '01 Base',       text: lang === 'bg' ? 'Френско масло, био яйца, брашно от местна мелница.' : 'French butter, organic eggs, flour from a local mill.' },
    { label: lang === 'bg' ? '02 Пълнеж'    : '02 Filling',    text: lang === 'bg' ? 'Ганаш от белгийски шоколад 70%. Никакви заместители.' : 'Ganache from Belgian 70% chocolate. No substitutes.' },
    { label: lang === 'bg' ? '03 Покритие'  : '03 Coating',    text: lang === 'bg' ? 'Темпериран шоколад, излят на ръка — не фондан.' : 'Hand-poured tempered chocolate — not fondant.' },
    { label: lang === 'bg' ? '04 Декорация' : '04 Finish',     text: lang === 'bg' ? 'Ядливо злато, свежи цветя, шоколадови плочки.' : 'Edible gold, fresh flowers, chocolate leaves.' },
    { label: lang === 'bg' ? '05 Твоят ред' : '05 Your turn',  text: lang === 'bg' ? 'Избери форма, пълнеж и финал — сглобяваме за теб.' : 'Pick shape, filling and finish — we assemble it for you.' },
  ];

  const tierP = (i: number) => smooth(p * 5 - i * 0.7);
  const active = Math.min(stages.length - 1, Math.floor(p * stages.length));
  const flavors: FlavorId[] = ['pistachio', 'vanilla', 'cocoa', 'lemon', 'pistachio'];
  const toppers: TopperId[] = ['none', 'none', 'none', 'flowers', 'gold'];

  return (
    <section ref={ref} style={{
      background: 'var(--cream)', position: 'relative',
      minHeight: '400vh',
    }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        alignItems: 'center', overflow: 'hidden',
      }}>
        <div style={{ padding: '0 60px', position: 'relative' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: 'var(--rose)', marginBottom: 16 }}>
            02 — {lang === 'bg' ? 'АНАТОМИЯ НА ТОРТА' : 'ANATOMY OF A CAKE'}
          </div>
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5.5vw, 76px)',
            fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.03em',
            color: 'var(--wine)', marginBottom: 40,
          }}>
            {lang === 'bg' ? <>Всеки <em style={{ color: 'var(--rose)', fontWeight: 400 }}>пласт</em>,<br/>с намерение.</> : <>Every <em style={{ color: 'var(--rose)', fontWeight: 400 }}>layer</em>,<br/>with intent.</>}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {stages.map((s, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <div key={i} style={{
                  padding: '16px 20px', borderRadius: 14,
                  border: `1px solid ${isActive ? 'var(--rose)' : 'var(--line)'}`,
                  background: isActive ? 'var(--paper)' : 'transparent',
                  opacity: isDone ? 0.5 : 1,
                  boxShadow: isActive ? 'var(--shadow-soft)' : 'none',
                  transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: isActive ? 'translateX(8px)' : 'translateX(0)',
                }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
                    <div style={{
                      fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.22em',
                      color: isActive ? 'var(--rose)' : 'var(--muted)', fontWeight: 600,
                    }}>{s.label}</div>
                    {isActive && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--rose)', animation: 'shimmer 1.2s infinite' }} />}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--wine)', marginTop: 6, lineHeight: 1.5 }}>{s.text}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)', width: 440, height: 500,
          }}>
            <div style={{
              position: 'absolute', bottom: 60, left: '50%',
              transform: `translateX(-50%) scaleX(${tierP(-1) ? 1 : 0})`,
              width: 320, height: 22,
              background: 'linear-gradient(180deg, var(--wine-soft), var(--wine-deep))',
              borderRadius: '50%',
              boxShadow: '0 14px 30px -8px rgba(90, 31, 46, 0.5)',
              transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            }} />

            <div style={{
              position: 'absolute', inset: 0,
              transform: `scale(${tierP(0)})`, transformOrigin: 'center bottom',
              opacity: tierP(0),
              transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            }}>
              <CakeRender shape="round" flavorId={flavors[active]} sizeId="lg" topperId={toppers[active]} scale={1.1} />
            </div>

            {[
              { s: 1, x: -60, col: 'var(--wine-soft)' },
              { s: 2, x:  60, col: 'var(--rose)' },
              { s: 3, x: -80, col: '#D4A574' },
              { s: 4, x:  80, col: 'var(--lavender)' },
            ].map((d, i) => {
              const fall = smooth(p * 5 - d.s + 0.3);
              return (
                <div key={i} style={{
                  position: 'absolute', left: `calc(50% + ${d.x}px)`, top: '10%',
                  width: 14, height: 14, borderRadius: '50%',
                  background: d.col, opacity: fall > 0 && fall < 0.9 ? 1 : 0,
                  transform: `translateY(${fall * 260}px)`,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                }} />
              );
            })}
          </div>

          <div style={{
            position: 'absolute', bottom: 40, left: 60, right: 60,
            height: 2, background: 'var(--line)', borderRadius: 2, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${smooth(p) * 100}%`,
              background: 'var(--rose)', transition: 'width 0.1s linear',
            }} />
          </div>
          <div style={{
            position: 'absolute', bottom: 50, left: 60,
            fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.2em',
            color: 'var(--muted)', textTransform: 'uppercase',
          }}>{lang === 'bg' ? 'скрол · сглобяване' : 'scroll · assembly'}</div>
        </div>
      </div>
    </section>
  );
}

export function VariantsStrip({ lang }: { lang: Lang }) {
  const cakes: { shape: ShapeId; flavor: FlavorId; topper: TopperId; name: string; ing: string }[] = [
    { shape: 'round',  flavor: 'pistachio', topper: 'flowers', name: lang === 'bg' ? 'Пролет' : 'Spring',        ing: lang === 'bg' ? 'шамфъстък · роза'   : 'pistachio · rose' },
    { shape: 'heart',  flavor: 'vanilla',   topper: 'fruits',  name: lang === 'bg' ? 'Годеж'  : 'Engagement',    ing: lang === 'bg' ? 'ванилия · малина'   : 'vanilla · raspberry' },
    { shape: 'square', flavor: 'cocoa',     topper: 'gold',    name: lang === 'bg' ? 'Смокинг' : 'Tuxedo',       ing: lang === 'bg' ? 'какао · лешник'     : 'cocoa · hazelnut' },
    { shape: 'round',  flavor: 'lemon',     topper: 'flowers', name: lang === 'bg' ? 'Полет'  : 'Flight',        ing: lang === 'bg' ? 'лимон · боровинка'  : 'lemon · blueberry' },
    { shape: 'heart',  flavor: 'cocoa',     topper: 'gold',    name: lang === 'bg' ? 'Св. Валентин' : 'Valentine', ing: lang === 'bg' ? 'какао · череша'   : 'cocoa · cherry' },
  ];

  return (
    <section style={{
      background: 'var(--paper)', padding: '140px 0 100px',
      borderTop: '1px solid var(--line)',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px', marginBottom: 60 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: 'var(--muted)', marginBottom: 16 }}>
              03 — {lang === 'bg' ? 'ХАРАКТЕРИ' : 'CHARACTERS'}
            </div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5.5vw, 76px)', fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--wine)' }}>
              {lang === 'bg' ? <>Пет <em style={{ color: 'var(--rose)', fontWeight: 400 }}>силуета</em>.</> : <>Five <em style={{ color: 'var(--rose)', fontWeight: 400 }}>silhouettes</em>.</>}
            </h2>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', maxWidth: 420, justifySelf: 'end' }}>
            {lang === 'bg' ? 'Сглоби твоята от деветте пълнежа, четирите декорации и трите форми — или избери готов характер.' : 'Assemble yours from nine fillings, four finishes and three shapes — or pick a ready character.'}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, padding: '0 40px', overflowX: 'auto' }} className="scroll-area">
        {cakes.map((c, i) => (
          <div key={i} style={{
            flexShrink: 0, width: 320,
            background: 'var(--cream)', borderRadius: 22,
            padding: '24px 20px 20px', border: '1px solid var(--line)',
            transform: `translateY(${(i % 2) * -16}px) rotate(${(i - 2) * 0.8}deg)`,
            transition: 'transform 0.5s',
          }}>
            <div style={{ height: 280, position: 'relative' }}>
              <CakeRender shape={c.shape} flavorId={c.flavor} sizeId="md" topperId={c.topper} scale={0.75} />
            </div>
            <div style={{ paddingTop: 16, borderTop: '1px solid var(--line)', marginTop: 8 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.22em', color: 'var(--muted)' }}>N° 0{i+1}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 500, color: 'var(--wine)', marginTop: 4 }}>{c.name}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{c.ing}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StorySection({ lang }: { lang: Lang }) {
  return (
    <section style={{
      background: 'var(--cream)', padding: '140px 0 120px', position: 'relative',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: 'var(--muted)', marginBottom: 20 }}>
            04 — {lang === 'bg' ? 'ИСТОРИЯ' : 'STORY'}
          </div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5vw, 68px)', fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--wine)' }}>
            {lang === 'bg' ? <>„Отворихме Пастелито, защото ни <em style={{ color: 'var(--rose)', fontWeight: 400 }}>омръзна</em> да махаме фондан от чинията си.“</> : <>&ldquo;We opened Pastelito because we were <em style={{ color: 'var(--rose)', fontWeight: 400 }}>tired</em> of scraping fondant off our plates.&rdquo;</>}
          </h2>
          <div style={{ marginTop: 40, fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            — Симо & Мария · {lang === 'bg' ? 'основатели' : 'founders'}
          </div>
        </div>

        <div style={{ marginTop: 80, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { k: lang === 'bg' ? 'От 2019' : 'Since 2019', v: '6+',  d: lang === 'bg' ? 'години без фондан' : 'years fondant-free' },
            { k: lang === 'bg' ? 'Торти'   : 'Cakes',      v: '2k+', d: lang === 'bg' ? 'доставени от 2019' : 'delivered since 2019' },
            { k: lang === 'bg' ? 'Рейтинг' : 'Rating',     v: '4.9', d: '★★★★★ Google' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '32px 20px', background: 'var(--paper)', borderRadius: 18, border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--muted)', textTransform: 'uppercase' }}>{s.k}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 68, fontWeight: 500, color: 'var(--wine)', lineHeight: 1, letterSpacing: '-0.03em', marginTop: 8 }}>{s.v}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8 }}>{s.d}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 80 }}>
          <Link href="/configurator" style={{
            display: 'inline-flex', alignItems: 'center', gap: 14,
            padding: '20px 36px', background: 'var(--rose)', color: 'var(--paper)',
            fontSize: 13, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600,
            borderRadius: 999, textDecoration: 'none', boxShadow: 'var(--shadow-pop)',
          }}>{lang === 'bg' ? 'Сглоби твоята торта' : 'Build your cake'} ↗</Link>
        </div>
      </div>
    </section>
  );
}
