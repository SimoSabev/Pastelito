'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '@/components/i18n/LangProvider';
import { MENU_DATA } from '@/components/landing/menuData';

export default function MenuPage() {
  const { lang } = useLang();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');

  const items = MENU_DATA.items.filter(i =>
    (cat === 'all' || i.cat === cat) &&
    (!q || i.name[lang].toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <section style={{ paddingTop: 120, paddingBottom: 100, minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: 'var(--muted)', marginBottom: 14 }}>
            {lang === 'bg' ? 'МЕНЮ · ТОРТИ & ПЕЧИВА' : 'MENU · CAKES & BAKES'}
          </div>
          <h1 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(56px, 8vw, 124px)',
            fontWeight: 400, lineHeight: 0.9, letterSpacing: '-0.04em', color: 'var(--wine)',
          }}>
            {lang === 'bg' ? <>Всичко, което <em style={{ color: 'var(--rose)', fontWeight: 400 }}>печем</em>.</> : <>Everything we <em style={{ color: 'var(--rose)', fontWeight: 400 }}>bake</em>.</>}
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--muted)', maxWidth: 560, margin: '22px auto 0' }}>
            {lang === 'bg' ? 'Обновяваме менюто всяка седмица. Всичко тук е правено днес, ръчно, без фондан.' : 'Menu refreshes weekly. Everything here was made today, by hand, without fondant.'}
          </p>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20,
          padding: '20px 28px', background: 'var(--paper)',
          border: '1px solid var(--line)', borderRadius: 999,
          marginBottom: 40, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {MENU_DATA.categories.map(c => (
              <button key={c.id} onClick={() => setCat(c.id)} style={{
                padding: '8px 14px', borderRadius: 999, border: 'none',
                background: cat === c.id ? 'var(--wine)' : 'transparent',
                color: cat === c.id ? 'var(--paper)' : 'var(--wine)',
                fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                transition: 'all 0.3s', cursor: 'pointer',
              }}>{lang === 'bg' ? c.bg : c.en}</button>
            ))}
          </div>
          <input value={q} onChange={e => setQ(e.target.value)}
            placeholder={lang === 'bg' ? 'Търси…' : 'Search…'}
            style={{
              padding: '10px 16px', border: '1px solid var(--line)',
              background: 'var(--cream)', borderRadius: 999,
              fontSize: 13, color: 'var(--wine)', minWidth: 200, outline: 'none',
            }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 22 }}>
          {items.map(item => (
            <div key={item.id} style={{
              background: 'var(--paper)', borderRadius: 20,
              overflow: 'hidden', border: '1px solid var(--line)',
              transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)', cursor: 'pointer',
            }}>
              <div style={{ aspectRatio: '4/3', position: 'relative', overflow: 'hidden' }}>
                { }
                <img src={item.img} alt={item.name[lang]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {item.tag && (
                  <div style={{
                    position: 'absolute', top: 12, left: 12,
                    padding: '6px 12px', background: item.tag === 'new' ? 'var(--rose)' : 'var(--wine)',
                    color: 'var(--paper)', borderRadius: 999,
                    fontFamily: 'var(--mono)', fontSize: 9, fontWeight: 600,
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                  }}>{item.tag === 'new' ? (lang === 'bg' ? 'нов' : 'new') : item.tag === 'bestseller' ? (lang === 'bg' ? 'хит' : 'top') : 'signature'}</div>
                )}
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 19, fontWeight: 500, color: 'var(--wine)' }}>{item.name[lang]}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 17, fontWeight: 600, color: 'var(--rose)', whiteSpace: 'nowrap' }}>
                    {item.price}<span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--mono)', marginLeft: 3 }}>{lang === 'bg' ? 'лв' : 'BGN'}</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6, lineHeight: 1.5 }}>{item.desc[lang]}</div>
                <Link href="/order" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  marginTop: 14, fontFamily: 'var(--mono)', fontSize: 10,
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--wine)', textDecoration: 'none', fontWeight: 600,
                }}>{lang === 'bg' ? 'поръчай' : 'order'} →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
