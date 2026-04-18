'use client';

import { useState, useMemo } from 'react';
import { CakeRender, type ShapeId, type FlavorId, type SizeId, type TopperId } from './CakeRender';
import { DICT, type Lang } from './pastelitoDict';

export function MobileConfigurator({ lang }: { lang: Lang }) {
  const t = DICT[lang].conf;
  const [shape] = useState<ShapeId>('round');
  const [flavor, setFlavor] = useState<FlavorId>('pistachio');
  const [size, setSize] = useState<SizeId>('md');
  const [topper] = useState<TopperId>('flowers');

  const total = useMemo(() => {
    const sP = t.sizes.find(s => s.id === size)?.price ?? 0;
    const tP = t.toppers.find(x => x.id === topper)?.add ?? 0;
    return sP + tP;
  }, [size, topper, t]);

  const fields = [
    { k: t.shape,  v: t.shapes.find(s => s.id === shape)?.label },
    { k: t.flavor, v: t.flavors.find(f => f.id === flavor)?.label },
    { k: t.size,   v: t.sizes.find(s => s.id === size)?.diam },
    { k: t.decor,  v: t.toppers.find(x => x.id === topper)?.label },
  ];

  return (
    <div style={{
      width: 390, height: 844, background: 'var(--paper)',
      borderRadius: 56, position: 'relative', overflow: 'hidden',
      boxShadow: 'var(--shadow-warm)',
      border: '8px solid var(--ink)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        padding: '14px 28px 6px', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        fontSize: 13, fontWeight: 600, color: 'var(--ink)',
      }}>
        <span>9:41</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11 }}>
          <span>●●●●</span><span>5G</span><span>▮</span>
        </div>
      </div>
      <div style={{
        position: 'absolute', top: 14, left: '50%',
        transform: 'translateX(-50%)', width: 110, height: 32,
        background: 'var(--ink)', borderRadius: 999, zIndex: 5,
      }} />

      <div style={{
        padding: '16px 22px 10px', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        borderBottom: '1px solid var(--line)',
      }}>
        <button style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'var(--cream)', border: '1px solid var(--line)',
          fontSize: 16, color: 'var(--wine)', cursor: 'pointer',
        }}>←</button>
        <div style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ fontSize: 9 }}>N° PST·24·61</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--wine)', fontWeight: 500 }}>
            {lang === 'bg' ? 'Твоята торта' : 'Your cake'}
          </div>
        </div>
        <button style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'var(--cream)', border: '1px solid var(--line)',
          fontSize: 14, cursor: 'pointer',
        }}>♡</button>
      </div>

      <div style={{
        flex: 1, position: 'relative', minHeight: 280,
        background: 'linear-gradient(160deg, var(--cream) 0%, var(--cream-warm) 100%)',
      }}>
        <CakeRender shape={shape} flavorId={flavor} sizeId={size} topperId={topper} scale={0.85} />
      </div>

      <div style={{
        background: 'var(--paper)', borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow: '0 -8px 30px -10px rgba(90, 31, 46, 0.18)',
        padding: '8px 22px 20px',
        position: 'relative', zIndex: 2,
      }}>
        <div style={{
          width: 40, height: 4, background: 'var(--line)',
          borderRadius: 2, margin: '4px auto 12px',
        }} />

        <div style={{
          display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 10,
        }} className="scroll-area">
          {fields.map((p, i) => (
            <div key={i} style={{
              flexShrink: 0, padding: '6px 10px',
              background: 'var(--cream)', border: '1px solid var(--line)',
              borderRadius: 999, display: 'flex', gap: 6, alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{p.k}</span>
              <span style={{ fontSize: 11, color: 'var(--wine)', fontWeight: 500 }}>{p.v}</span>
            </div>
          ))}
        </div>

        <div className="eyebrow" style={{ fontSize: 9, marginBottom: 8 }}>{t.flavor}</div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 14 }} className="scroll-area">
          {t.flavors.map(f => {
            const dot = ({ pistachio: '#9FB880', vanilla: '#E8CCA8', cocoa: '#5C3326', lemon: '#E8D27A' } as Record<string, string>)[f.id];
            return (
              <button key={f.id} onClick={() => setFlavor(f.id as FlavorId)} style={{
                flexShrink: 0, padding: '8px 14px 8px 8px',
                border: `1.5px solid ${flavor === f.id ? 'var(--wine)' : 'var(--line)'}`,
                background: flavor === f.id ? 'var(--wine)' : 'var(--paper)',
                color: flavor === f.id ? 'var(--paper)' : 'var(--ink)',
                borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
              }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: dot, boxShadow: 'inset 0 0 0 2px var(--paper)' }} />
                {f.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
          {t.sizes.map(s => (
            <button key={s.id} onClick={() => setSize(s.id as SizeId)} style={{
              padding: '8px 4px', borderRadius: 10,
              border: `1.5px solid ${size === s.id ? 'var(--rose)' : 'var(--line)'}`,
              background: size === s.id ? 'var(--rose-soft)' : 'var(--paper)',
              fontFamily: 'var(--serif)', fontSize: 13, fontWeight: 500,
              color: 'var(--wine)', cursor: 'pointer',
            }}>{s.diam}</button>
          ))}
        </div>

        <button style={{
          width: '100%', padding: '16px',
          background: 'var(--wine)', color: 'var(--paper)',
          borderRadius: 999, fontSize: 11, letterSpacing: '0.22em',
          textTransform: 'uppercase', fontWeight: 600, border: 'none',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          boxShadow: 'var(--shadow-soft)', cursor: 'pointer',
        }}>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 18, letterSpacing: 'normal', textTransform: 'none', fontWeight: 500 }}>
            {total} {t.currency}
          </span>
          <span>{t.submit} →</span>
        </button>
      </div>

      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, background: 'var(--ink)', borderRadius: 999, opacity: 0.9,
      }} />
    </div>
  );
}
