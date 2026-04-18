'use client';

import type { CSSProperties, ReactNode } from 'react';

export type ShapeId = 'round' | 'heart' | 'square';
export type FlavorId = 'pistachio' | 'vanilla' | 'cocoa' | 'lemon';
export type SizeId = 'sm' | 'md' | 'lg' | 'xl';
export type TopperId = 'none' | 'flowers' | 'gold' | 'fruits';

type Props = {
  shape: ShapeId;
  flavorId: FlavorId;
  sizeId: SizeId;
  topperId: TopperId;
  scale?: number;
  message?: string;
};

const FLAVOR_MAP: Record<FlavorId, { cream: string; accent: string; drip: string }> = {
  pistachio: { cream: '#C5D9C0', accent: '#9FB880', drip: '#A8C49A' },
  vanilla:   { cream: '#F2E2C9', accent: '#E8CCA8', drip: '#E63B7A' },
  cocoa:     { cream: '#7A4A3E', accent: '#5C3326', drip: '#3D1F18' },
  lemon:     { cream: '#F5E5A8', accent: '#E8D27A', drip: '#A4B3D6' },
};

const SIZE_SCALE: Record<SizeId, number> = { sm: 0.72, md: 0.88, lg: 1.0, xl: 1.18 };

export function CakeRender({ shape, flavorId, sizeId, topperId, scale = 1, message = '' }: Props) {
  const f = FLAVOR_MAP[flavorId] || FLAVOR_MAP.pistachio;
  const sizeScale = SIZE_SCALE[sizeId] || 1;
  const baseW = 260 * sizeScale * scale;

  const shapeCSS: CSSProperties = (
    shape === 'round'  ? { borderRadius: '50% / 14%' } :
    shape === 'heart'  ? { borderRadius: '50% 50% 12% 50%', transform: 'rotate(-45deg) skew(-2deg, -2deg)' } :
    shape === 'square' ? { borderRadius: '12% / 14%' } : {}
  );

  const tierLayer = (w: number, h: number, color: string, drip: boolean): ReactNode => (
    <div style={{
      position: 'relative',
      width: w, height: h,
      background: `linear-gradient(180deg, ${color} 0%, ${color} 60%, rgba(0,0,0,0.08) 100%)`,
      ...shapeCSS,
      boxShadow: 'inset 0 -8px 16px rgba(0,0,0,0.1), inset 0 4px 10px rgba(255,255,255,0.4), 0 14px 30px -10px rgba(90, 31, 46, 0.35)',
      transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      overflow: 'visible',
    }}>
      {drip && (
        <div style={{
          position: 'absolute', top: -2, left: '6%', right: '6%', height: '50%',
          pointerEvents: 'none',
          background: f.drip,
          borderRadius: '0 0 35% 35% / 0 0 90% 90%',
          opacity: 0.92,
          maskImage: 'radial-gradient(ellipse at top, black 60%, transparent 95%)',
        }} />
      )}
      <div style={{
        position: 'absolute', top: '10%', left: '12%',
        width: '24%', height: '20%', borderRadius: '50%',
        background: 'rgba(255,255,255,0.18)', filter: 'blur(8px)',
        pointerEvents: 'none',
      }} />
    </div>
  );

  return (
    <div style={{
      position: 'relative',
      width: '100%', height: '100%',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      paddingBottom: 60 * scale,
    }}>
      <div style={{
        position: 'absolute', bottom: 40 * scale,
        width: baseW + 70, height: 22,
        background: 'linear-gradient(180deg, var(--wine-soft) 0%, var(--wine-deep) 100%)',
        borderRadius: '50%',
        boxShadow: '0 14px 30px -8px rgba(90, 31, 46, 0.5)',
      }} />
      <div style={{
        position: 'absolute', bottom: 56 * scale,
        width: baseW + 50, height: 8,
        background: 'var(--wine-deep)',
        borderRadius: '50%',
        opacity: 0.5,
        filter: 'blur(2px)',
      }} />

      <div style={{
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        marginBottom: 50 * scale,
      }}>
        <Topper id={topperId} scale={scale} />
        {tierLayer(baseW * 0.5, 50 * sizeScale * scale, f.cream, false)}
        <div style={{ marginTop: -8 * scale, position: 'relative' }}>
          {tierLayer(baseW * 0.74, 60 * sizeScale * scale, '#FFFCF6', true)}
        </div>
        <div style={{ marginTop: -8 * scale, position: 'relative' }}>
          {tierLayer(baseW, 72 * sizeScale * scale, f.cream, false)}
          <div style={{
            position: 'absolute', bottom: '24%', left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, transparent, #D4A574 30%, #F5E5A8 50%, #D4A574 70%, transparent)',
            opacity: 0.6,
          }} />
        </div>
      </div>

      {message && (
        <div style={{
          position: 'absolute', bottom: 14 * scale, left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--serif)', fontStyle: 'italic',
          fontSize: 14 * scale, color: 'var(--wine)',
          opacity: 0.7, textAlign: 'center', maxWidth: '80%',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>&ldquo;{message}&rdquo;</div>
      )}
    </div>
  );
}

function Topper({ id, scale = 1 }: { id: TopperId; scale?: number }) {
  if (id === 'none') return null;
  if (id === 'flowers') return (
    <div style={{
      display: 'flex', gap: 3, marginBottom: -10 * scale,
      transition: 'all 0.5s', animation: 'float 4s ease-in-out infinite',
    }}>
      {[{ c: '#E63B7A', s: 14 }, { c: '#F5C9D6', s: 10 }, { c: '#C9B8D9', s: 12 }, { c: '#F7C9D6', s: 9 }].map((d, i) => (
        <div key={i} style={{
          width: d.s * scale, height: d.s * scale, borderRadius: '50%',
          background: d.c, marginTop: i % 2 ? 4 : 0,
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        }} />
      ))}
    </div>
  );
  if (id === 'gold') return (
    <div style={{
      width: 36 * scale, height: 12 * scale,
      marginBottom: -6 * scale,
      background: 'linear-gradient(135deg, #F7E08C 0%, #D4A574 50%, #F5E5A8 100%)',
      borderRadius: '50%',
      boxShadow: '0 4px 14px rgba(212, 165, 116, 0.6), inset 0 1px 2px rgba(255,255,255,0.6)',
      transform: 'rotate(-8deg)',
    }} />
  );
  if (id === 'fruits') return (
    <div style={{
      display: 'flex', gap: 4, marginBottom: -8 * scale,
      animation: 'float 4s ease-in-out infinite',
    }}>
      {[{ c: '#D8344B', s: 11 }, { c: '#9E2B3D', s: 9 }, { c: '#D8344B', s: 11 }, { c: '#7B1F2E', s: 8 }].map((d, i) => (
        <div key={i} style={{
          width: d.s * scale, height: d.s * scale, borderRadius: '50%',
          background: `radial-gradient(circle at 30% 30%, ${d.c}, ${d.c}99)`,
          marginTop: i % 2 ? 3 : 0,
          boxShadow: '0 2px 4px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(0,0,0,0.2)',
        }} />
      ))}
    </div>
  );
  return null;
}
