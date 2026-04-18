'use client';

import { useEffect, useState, type RefObject } from 'react';
import Link from 'next/link';
import { CakeRender } from './CakeRender';
import type { Lang } from './pastelitoDict';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));
export const smooth = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

export function useSectionProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh;
      const scrolled = vh - r.top;
      setP(Math.min(1, Math.max(0, scrolled / total)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [ref]);
  return p;
}

export function LandingHero({ lang }: { lang: Lang }) {
  const [mx, setMx] = useState(0.5);
  const [my, setMy] = useState(0.5);
  useEffect(() => {
    const on = (e: MouseEvent) => {
      setMx(e.clientX / window.innerWidth);
      setMy(e.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', on);
    return () => window.removeEventListener('mousemove', on);
  }, []);

  const words = lang === 'bg'
    ? ['Без', 'фондан.', <em key="i" style={{ color: 'var(--rose)', fontWeight: 400 }}>Само</em>, 'масло,', <em key="i2" style={{ color: 'var(--wine-soft)', fontStyle: 'italic', fontWeight: 300 }}>шоколад</em>, '&', 'ръчна', 'работа.']
    : ['No', 'fondant.', <em key="i" style={{ color: 'var(--rose)', fontWeight: 400 }}>Just</em>, 'butter,', <em key="i2" style={{ color: 'var(--wine-soft)', fontStyle: 'italic', fontWeight: 300 }}>chocolate</em>, '&', 'handwork.'];

  return (
    <section style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      paddingTop: 120, paddingBottom: 60, background: 'var(--cream)',
    }}>
      <div style={{
        position: 'absolute', top: '10%', right: '-10%',
        width: 720, height: 820, borderRadius: '50%',
        background: 'var(--lavender-soft)', opacity: 0.6, zIndex: 0,
        transform: `translate(${(mx - 0.5) * -24}px, ${(my - 0.5) * -24}px)`,
        transition: 'transform 0.4s ease-out',
      }} />
      <div style={{
        position: 'absolute', bottom: '-15%', left: '-10%',
        width: 520, height: 520, borderRadius: '50%',
        background: 'var(--rose-soft)', opacity: 0.45, zIndex: 0,
        transform: `translate(${(mx - 0.5) * 30}px, ${(my - 0.5) * 30}px)`,
        transition: 'transform 0.4s ease-out',
      }} />

      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1440, margin: '0 auto', padding: '0 40px',
        display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40, alignItems: 'center',
        minHeight: 'calc(100vh - 200px)',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
            <span style={{ height: 1, width: 40, background: 'var(--wine-soft)' }} />
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--wine)' }}>
              {lang === 'bg' ? 'Сладкарница · Варна · от 2019' : 'Patisserie · Varna · since 2019'}
            </span>
          </div>

          <h1 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(52px, 9vw, 140px)',
            fontWeight: 400, lineHeight: 0.86,
            letterSpacing: '-0.04em', color: 'var(--wine)',
          }}>
            {words.map((w, i) => (
              <span key={i} style={{
                display: 'inline-block', marginRight: '0.28em',
                animation: `fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.07}s both`,
              }}>{w}</span>
            ))}
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, marginTop: 48, alignItems: 'end' }}>
            <p style={{ maxWidth: 420, fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', textWrap: 'pretty' }}>
              {lang === 'bg'
                ? 'Повечето сладкарници обличат тортите си във фондан — пластмасова захарна кора, която изглежда перфектно и има вкус на нищо. Ние не го правим. Ние боядисваме с шоколад.'
                : "Most bakeries coat their cakes in fondant — a plastic sugar shell that looks perfect and tastes like nothing. We don't. We paint with chocolate."}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link href="/configurator" style={{
                padding: '16px 26px', background: 'var(--wine)', color: 'var(--paper)',
                fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 600,
                borderRadius: 999, textDecoration: 'none', boxShadow: 'var(--shadow-soft)',
              }}>{lang === 'bg' ? 'Сглоби твоя' : 'Build yours'} ↗</Link>
              <Link href="/menu" style={{
                padding: '16px 22px', fontSize: 11, letterSpacing: '0.22em',
                textTransform: 'uppercase', fontWeight: 600, color: 'var(--wine)',
                borderRadius: 999, border: '1px solid var(--line)', textDecoration: 'none',
              }}>{lang === 'bg' ? 'Виж менюто' : 'See menu'}</Link>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', height: 560 }}>
          <div style={{
            position: 'absolute', inset: 0,
            transform: `translate(${(mx - 0.5) * 12}px, ${(my - 0.5) * 12}px)`,
            transition: 'transform 0.3s ease-out',
          }}>
            <CakeRender shape="round" flavorId="pistachio" sizeId="lg" topperId="flowers" message="" scale={1.1} />
          </div>
          <div style={{
            position: 'absolute', top: 40, left: -20, width: 130, height: 130,
            animation: 'spin-slow 28s linear infinite',
          }}>
            <svg viewBox="0 0 130 130" width="130" height="130">
              <defs>
                <path id="cp-h" d="M 65, 65 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />
              </defs>
              <circle cx="65" cy="65" r="63" fill="var(--lavender)" opacity="0.9" />
              <text fill="var(--wine)" style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.32em', fontWeight: 600 }}>
                <textPath href="#cp-h">PASTELITO · NO FONDANT · ONLY CHOCOLATE · </textPath>
              </text>
              <circle cx="65" cy="65" r="6" fill="var(--rose)" />
            </svg>
          </div>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em',
        textTransform: 'uppercase', color: 'var(--muted)', zIndex: 5,
      }}>
        <span>{lang === 'bg' ? 'Скрол към разликата' : 'Scroll the difference'}</span>
        <span style={{ fontSize: 16, animation: 'bounce 2s infinite' }}>↓</span>
      </div>
    </section>
  );
}
