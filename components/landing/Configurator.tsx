'use client';

import { useState, useMemo, useEffect } from 'react';
import { CakeRender, type ShapeId, type FlavorId, type SizeId, type TopperId } from './CakeRender';
import { DICT, type Lang } from './pastelitoDict';

export function Configurator({ lang = 'bg' }: { lang?: Lang }) {
  const t = DICT[lang].conf;
  const [step, setStep]       = useState(0);
  const [shape, setShape]     = useState<ShapeId>('round');
  const [flavor, setFlavor]   = useState<FlavorId>('pistachio');
  const [size, setSize]       = useState<SizeId>('md');
  const [topper, setTopper]   = useState<TopperId>('flowers');
  const [message, setMessage] = useState(t.msgPlaceholder);
  const [date, setDate]       = useState('2026-04-25');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { setMessage(DICT[lang].conf.msgPlaceholder); }, [lang]);

  const total = useMemo(() => {
    const sizeP = t.sizes.find(s => s.id === size)?.price ?? 0;
    const topP  = t.toppers.find(x => x.id === topper)?.add ?? 0;
    return sizeP + topP;
  }, [size, topper, t]);

  const steps = [
    { key: 'shape',  label: t.shape,   hint: t.shapeHint },
    { key: 'flavor', label: t.flavor,  hint: t.flavorHint },
    { key: 'size',   label: t.size,    hint: t.sizeHint },
    { key: 'decor',  label: t.decor,   hint: t.decorHint },
    { key: 'finish', label: t.message, hint: t.messageHint },
  ];

  const selectedFlavor = t.flavors.find(f => f.id === flavor)!;
  const selectedSize   = t.sizes.find(s => s.id === size)!;
  const selectedShape  = t.shapes.find(s => s.id === shape)!;
  const selectedTop    = t.toppers.find(x => x.id === topper)!;

  return (
    <section id="configurator" style={{
      background: 'var(--cream)', padding: '120px 0 140px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '8%', right: '-10%',
        width: 540, height: 600, borderRadius: '50%',
        background: 'var(--lavender-soft)', opacity: 0.5, zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-6%',
        width: 420, height: 420, borderRadius: '50%',
        background: 'var(--bone)', opacity: 0.6, zIndex: 0,
      }} />

      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1280, margin: '0 auto', padding: '0 40px',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr auto', gap: 40,
          alignItems: 'end', marginBottom: 56,
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>03 — {lang === 'bg' ? 'Поръчай по мярка' : 'Custom order'}</div>
            <h2 style={{
              fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 5.5vw, 76px)',
              lineHeight: 0.95, fontWeight: 400, letterSpacing: '-0.03em',
              color: 'var(--wine)', maxWidth: 720,
            }}>
              {lang === 'bg' ? <>Сглоби своята <em style={{ color: 'var(--rose)', fontWeight: 400 }}>торта</em>.</> : <>Compose your <em style={{ color: 'var(--rose)', fontWeight: 400 }}>cake</em>.</>}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="eyebrow">{t.step} {step + 1} {t.of} {steps.length}</span>
            <div style={{ display: 'flex', gap: 4 }}>
              {steps.map((_, i) => (
                <div key={i} style={{
                  width: i === step ? 28 : 8, height: 4, borderRadius: 2,
                  background: i <= step ? 'var(--wine)' : 'var(--line)',
                  transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{
          background: 'var(--paper)',
          borderRadius: 28,
          boxShadow: 'var(--shadow-warm)',
          overflow: 'hidden',
          display: 'grid', gridTemplateColumns: '1.05fr 1fr',
          minHeight: 660, border: '1px solid var(--line)',
        }}>
          <div style={{
            background: 'linear-gradient(160deg, var(--cream-warm) 0%, var(--bone) 100%)',
            position: 'relative', display: 'flex', flexDirection: 'column',
            borderRight: '1px solid var(--line)',
          }}>
            <div style={{
              padding: '20px 28px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderBottom: '1px solid var(--line)',
            }}>
              <div className="eyebrow">N° PST·24·61</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--rose)', animation: 'shimmer 2s infinite',
                }} />
                <span className="eyebrow" style={{ fontSize: 9 }}>
                  {lang === 'bg' ? 'ПРЕГЛЕД НА ЖИВО' : 'LIVE PREVIEW'}
                </span>
              </div>
            </div>

            <div style={{ flex: 1, position: 'relative', minHeight: 420 }}>
              <CakeRender shape={shape} flavorId={flavor} sizeId={size} topperId={topper} message={message} />
            </div>

            <div style={{
              padding: '20px 28px',
              display: 'flex', flexWrap: 'wrap', gap: 8,
              borderTop: '1px solid var(--line)',
              background: 'rgba(255, 252, 246, 0.5)',
              backdropFilter: 'blur(8px)',
            }}>
              {[
                { k: t.shape,  v: selectedShape.label },
                { k: t.flavor, v: selectedFlavor.label },
                { k: t.size,   v: selectedSize.diam },
                { k: t.decor,  v: selectedTop.label },
              ].map((p, i) => (
                <div key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '6px 12px', background: 'var(--paper)',
                  border: '1px solid var(--line)', borderRadius: 999,
                }}>
                  <span style={{
                    fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.18em',
                    color: 'var(--muted)', textTransform: 'uppercase',
                  }}>{p.k}</span>
                  <span style={{ fontSize: 12, color: 'var(--wine)', fontWeight: 500 }}>{p.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            display: 'flex', flexDirection: 'column',
            background: 'var(--paper)', position: 'relative',
          }}>
            <div style={{
              padding: '20px 32px', display: 'flex',
              borderBottom: '1px solid var(--line)',
              gap: 4, overflowX: 'auto',
            }} className="scroll-area">
              {steps.map((s, i) => (
                <button key={s.key} onClick={() => setStep(i)} style={{
                  padding: '10px 14px', borderRadius: 999,
                  background: i === step ? 'var(--wine)' : 'transparent',
                  color: i === step ? 'var(--paper)' : 'var(--muted)',
                  fontSize: 11, fontFamily: 'var(--mono)', letterSpacing: '0.14em',
                  textTransform: 'uppercase', fontWeight: 600,
                  whiteSpace: 'nowrap', transition: 'all 0.3s', border: 'none', cursor: 'pointer',
                }}>
                  0{i+1} {s.label}
                </button>
              ))}
            </div>

            <div key={step} className="fade-up scroll-area" style={{
              flex: 1, padding: '32px 36px', overflowY: 'auto',
              display: 'flex', flexDirection: 'column', gap: 22,
            }}>
              <div>
                <h3 style={{
                  fontFamily: 'var(--serif)', fontSize: 32, fontWeight: 500,
                  color: 'var(--wine)', letterSpacing: '-0.02em', lineHeight: 1.05,
                }}>{steps[step].label}</h3>
                <p style={{
                  marginTop: 6, fontSize: 13, color: 'var(--muted)',
                  maxWidth: 380, lineHeight: 1.55,
                }}>{steps[step].hint}</p>
              </div>

              {step === 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {t.shapes.map(s => (
                    <ShapeCard key={s.id} active={shape === s.id} onClick={() => setShape(s.id as ShapeId)} shape={s.id as ShapeId}
                      label={s.label} hint={s.hint} />
                  ))}
                </div>
              )}

              {step === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {t.flavors.map(f => {
                    const dot = ({ pistachio: '#9FB880', vanilla: '#E8CCA8', cocoa: '#5C3326', lemon: '#E8D27A' } as Record<string, string>)[f.id];
                    return (
                      <button key={f.id} onClick={() => setFlavor(f.id as FlavorId)} style={{
                        padding: '16px 18px', textAlign: 'left',
                        border: `1.5px solid ${flavor === f.id ? 'var(--wine)' : 'var(--line)'}`,
                        background: flavor === f.id ? 'var(--wine)' : 'var(--paper)',
                        color: flavor === f.id ? 'var(--paper)' : 'var(--ink)',
                        borderRadius: 14, transition: 'all 0.3s',
                        display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer',
                      }}>
                        <span style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: dot, flexShrink: 0,
                          boxShadow: 'inset 0 0 0 3px var(--paper), 0 2px 6px rgba(0,0,0,0.15)',
                        }} />
                        <span style={{ flex: 1 }}>
                          <div style={{ fontFamily: 'var(--serif)', fontSize: 17, fontWeight: 500 }}>{f.label}</div>
                          <div style={{ fontSize: 11, opacity: flavor === f.id ? 0.75 : 0.6, marginTop: 2 }}>{f.desc}</div>
                        </span>
                        <span style={{
                          width: 18, height: 18, borderRadius: '50%',
                          border: `2px solid ${flavor === f.id ? 'var(--paper)' : 'var(--line)'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          {flavor === f.id && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--paper)' }} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 2 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                  {t.sizes.map(s => (
                    <button key={s.id} onClick={() => setSize(s.id as SizeId)} style={{
                      padding: '20px 16px', textAlign: 'left',
                      border: `1.5px solid ${size === s.id ? 'var(--rose)' : 'var(--line)'}`,
                      background: size === s.id ? 'var(--rose-soft)' : 'var(--paper)',
                      borderRadius: 14, transition: 'all 0.3s',
                      position: 'relative', cursor: 'pointer',
                    }}>
                      {s.popular && (
                        <span style={{
                          position: 'absolute', top: -8, right: 14,
                          background: 'var(--wine)', color: 'var(--paper)',
                          fontFamily: 'var(--mono)', fontSize: 8,
                          padding: '4px 8px', borderRadius: 999,
                          letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600,
                        }}>{s.popular}</span>
                      )}
                      <div style={{
                        fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 500,
                        color: 'var(--wine)', letterSpacing: '-0.02em',
                      }}>{s.diam}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{s.portions}</div>
                      <div style={{
                        fontFamily: 'var(--mono)', fontSize: 12, marginTop: 12,
                        color: 'var(--rose)', fontWeight: 600,
                      }}>{s.price} {t.currency}</div>
                    </button>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {t.toppers.map(x => (
                    <button key={x.id} onClick={() => setTopper(x.id as TopperId)} style={{
                      padding: '14px 18px', textAlign: 'left',
                      border: `1.5px solid ${topper === x.id ? 'var(--wine)' : 'var(--line)'}`,
                      background: topper === x.id ? 'var(--wine)' : 'var(--paper)',
                      color: topper === x.id ? 'var(--paper)' : 'var(--ink)',
                      borderRadius: 14, transition: 'all 0.3s',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
                    }}>
                      <span style={{ fontFamily: 'var(--serif)', fontSize: 17, fontWeight: 500 }}>{x.label}</span>
                      <span style={{
                        fontFamily: 'var(--mono)', fontSize: 11,
                        opacity: topper === x.id ? 0.75 : 0.55,
                      }}>{x.add ? `+${x.add} ${t.currency}` : '—'}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <label>
                    <div className="eyebrow" style={{ marginBottom: 8 }}>{t.message}</div>
                    <input value={message} maxLength={36} onChange={e => setMessage(e.target.value)}
                      placeholder={t.msgPlaceholder}
                      style={{
                        width: '100%', padding: '14px 16px',
                        border: '1.5px solid var(--line)', background: 'var(--cream)',
                        borderRadius: 12, fontSize: 16, color: 'var(--wine)',
                        fontFamily: 'var(--serif)', fontStyle: 'italic',
                        transition: 'border 0.3s', outline: 'none',
                      }}
                    />
                    <div style={{ marginTop: 4, display: 'flex', justifyContent: 'flex-end' }}>
                      <span className="eyebrow" style={{ fontSize: 9 }}>{message.length}/36</span>
                    </div>
                  </label>
                  <label>
                    <div className="eyebrow" style={{ marginBottom: 8 }}>{t.date}</div>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)}
                      style={{
                        width: '100%', padding: '14px 16px',
                        border: '1.5px solid var(--line)', background: 'var(--cream)',
                        borderRadius: 12, fontSize: 14, color: 'var(--wine)',
                        fontFamily: 'var(--mono)', letterSpacing: '0.04em', outline: 'none',
                      }}
                    />
                  </label>
                </div>
              )}
            </div>

            <div style={{
              padding: '20px 32px', borderTop: '1px solid var(--line)',
              display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 14,
              alignItems: 'center', background: 'var(--cream)',
            }}>
              <div>
                <div className="eyebrow" style={{ fontSize: 9 }}>{t.total}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
                  <span style={{
                    fontFamily: 'var(--serif)', fontSize: 36, fontWeight: 500,
                    color: 'var(--wine)', letterSpacing: '-0.02em', lineHeight: 1,
                  }}>{total}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)' }}>{t.currency}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} style={{
                    padding: '14px 18px', background: 'transparent',
                    border: '1px solid var(--line)', borderRadius: 999,
                    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: 'var(--wine)', fontWeight: 600, cursor: 'pointer',
                  }}>← {t.back}</button>
                )}
              </div>
              {step < steps.length - 1 ? (
                <button onClick={() => setStep(step + 1)} style={{
                  padding: '16px 26px', background: 'var(--wine)',
                  color: 'var(--paper)', borderRadius: 999, border: 'none',
                  fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
                  fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 10,
                  boxShadow: 'var(--shadow-soft)', transition: 'all 0.3s', cursor: 'pointer',
                }}>{t.next} →</button>
              ) : (
                <button
                  onClick={() => { setSubmitted(true); setTimeout(() => setSubmitted(false), 2400); }}
                  style={{
                    padding: '16px 26px', background: submitted ? 'var(--mint)' : 'var(--rose)',
                    color: submitted ? 'var(--wine)' : 'var(--paper)', borderRadius: 999, border: 'none',
                    fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
                    fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 10,
                    boxShadow: 'var(--shadow-pop)', transition: 'all 0.3s', cursor: 'pointer',
                  }}>
                  {submitted ? `✓ ${t.submitted}` : <>{t.submit} ↗</>}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShapeCard({ active, onClick, shape, label, hint }: { active: boolean; onClick: () => void; shape: ShapeId; label: string; hint: string }) {
  const shapeBox = (
    shape === 'round'  ? { borderRadius: '50%' } :
    shape === 'heart'  ? { borderRadius: '50% 50% 8% 50%', transform: 'rotate(-45deg)' } :
    shape === 'square' ? { borderRadius: '12%' } : {}
  );
  return (
    <button onClick={onClick} style={{
      padding: '20px 12px', textAlign: 'center',
      border: `1.5px solid ${active ? 'var(--wine)' : 'var(--line)'}`,
      background: active ? 'var(--wine)' : 'var(--paper)',
      color: active ? 'var(--paper)' : 'var(--ink)',
      borderRadius: 14, transition: 'all 0.3s',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer',
    }}>
      <span style={{
        width: 38, height: 38,
        background: active ? 'var(--paper)' : 'var(--wine)',
        ...shapeBox,
        transition: 'all 0.3s',
      }} />
      <span>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 16, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 10, opacity: 0.6, marginTop: 2 }}>{hint}</div>
      </span>
    </button>
  );
}
