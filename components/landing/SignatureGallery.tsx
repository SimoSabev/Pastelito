'use client';

import type { Lang } from './pastelitoDict';

export function SignatureGallery({ lang }: { lang: Lang }) {
  const items: { src: string; name: Record<Lang, string>; price: string; tag: Record<Lang, string> }[] = [
    { src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80', name: { bg: 'Кроасан с бадеми', en: 'Almond croissant' }, price: '3.20', tag: { bg: 'на ден', en: 'daily' } },
    { src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', name: { bg: 'Еклер с малини',    en: 'Raspberry éclair' }, price: '4.50', tag: { bg: 'нов', en: 'new' } },
    { src: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80', name: { bg: 'Pavlova',              en: 'Pavlova' }, price: '6.80', tag: { bg: 'сезонен', en: 'seasonal' } },
    { src: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=600&q=80', name: { bg: 'Тарт с лешник',       en: 'Hazelnut tart' }, price: '5.40', tag: { bg: 'класика', en: 'classic' } },
  ];

  return (
    <section id="gallery" style={{
      background: 'var(--paper)', padding: '120px 0',
      borderTop: '1px solid var(--line)',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60,
          alignItems: 'end', marginBottom: 64,
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>02 — {lang === 'bg' ? 'Подпис на сладкарницата' : 'Signature collection'}</div>
            <h2 style={{
              fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5.5vw, 76px)',
              lineHeight: 0.95, fontWeight: 400, letterSpacing: '-0.03em',
              color: 'var(--wine)',
            }}>
              {lang === 'bg' ? <>Дребни <em style={{ color: 'var(--rose)', fontWeight: 400 }}>чудеса</em></> : <>Small <em style={{ color: 'var(--rose)', fontWeight: 400 }}>wonders</em></>}
            </h2>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', maxWidth: 460, justifySelf: 'end' }}>
            {lang === 'bg'
              ? 'Четирите пастела, с които започна Пастелито през 2019 г. Все още най-търсените, все още правени на ръка всяка сутрин.'
              : 'The four pastries we opened with in 2019. Still the most-loved, still made by hand every morning.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
          {items.map((item, i) => (
            <div key={i} style={{ cursor: 'pointer', transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <div style={{
                aspectRatio: '4/5', borderRadius: 18, overflow: 'hidden',
                position: 'relative', boxShadow: 'var(--shadow-soft)',
              }}>
                { }
                <img src={item.src} alt={item.name[lang]}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{
                  position: 'absolute', top: 14, left: 14,
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'var(--paper)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600,
                  color: 'var(--wine)',
                }}>{String(i+1).padStart(2,'0')}</div>
                <div style={{
                  position: 'absolute', top: 14, right: 14,
                  padding: '6px 12px', background: 'var(--wine)',
                  borderRadius: 999, color: 'var(--paper)',
                  fontFamily: 'var(--mono)', fontSize: 9, fontWeight: 500,
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                }}>{item.tag[lang]}</div>
              </div>
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 500, color: 'var(--wine)' }}>{item.name[lang]}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{lang === 'bg' ? 'френско масло · ръчна изработка' : 'french butter · handcrafted'}</div>
                </div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 500, color: 'var(--rose)', whiteSpace: 'nowrap' }}>
                  {item.price}<span style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--mono)', marginLeft: 4 }}>{lang === 'bg' ? 'лв' : 'BGN'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
