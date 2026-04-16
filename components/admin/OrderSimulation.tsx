'use client';

import { useEffect, useRef, useState } from 'react';
import { Order, Platform, OrderStatus } from '@/types/order';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Zap, Sliders, X } from 'lucide-react';

interface OrderSimulationProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

// Platform weights — reflect realistic channel mix for a Varna bakery
const platformWeights: { p: Platform; w: number }[] = [
  { p: 'whatsapp', w: 40 },
  { p: 'viber', w: 22 },
  { p: 'facebook', w: 15 },
  { p: 'gmail', w: 13 },
  { p: 'phone', w: 10 },
];

const cakeTypes = [
  'Рождена торта',
  'Сватбена торта',
  'Детска торта',
  'Шоколадова торта',
  'Чийзкейк',
  'Еклери (6 бр.)',
  'Веганска торта',
  'Кето торта',
  'Торта с фондан',
  'Плодова торта',
  'Бадемов кроасан',
  'Канеле (4 бр.)',
];

const b2bCustomers = [
  'Ресторант Марина',
  'Кафе Арабика',
  'Хотел Palazzo',
  'Сладкарница Delights',
  'Ресторант Ла Море',
  'Бистро Морска звезда',
];

const b2cNames = [
  'Мария Петрова',
  'Иван Димитров',
  'Елена Стоянова',
  'София Николова',
  'Георги Попов',
  'Радостин Кирилов',
  'Анна Костова',
  'Наталия Михайлова',
  'Виктория Асенова',
  'Михаил Георгиев',
  'Петя Иванова',
  'Десислава Тодорова',
];

function pickWeighted(): Platform {
  const total = platformWeights.reduce((sum, x) => sum + x.w, 0);
  let r = Math.random() * total;
  for (const { p, w } of platformWeights) {
    if (r < w) return p;
    r -= w;
  }
  return 'whatsapp';
}

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomOrder(): Order {
  const isB2B = Math.random() > 0.7;
  const platform = pickWeighted();
  const name = isB2B ? rand(b2bCustomers) : rand(b2cNames);

  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + Math.floor(Math.random() * 14) + 1);

  const suffix = `${Date.now().toString(36).slice(-4)}${Math.floor(Math.random() * 100)}`;

  return {
    id: `ORD-${suffix}`,
    platform,
    customer: {
      id: `CUST-${suffix}`,
      name,
      type: isB2B ? 'b2b' : 'b2c',
      phone: `+359 88${Math.floor(1000000 + Math.random() * 8999999)}`,
      ...(isB2B && { company: name }),
    },
    cakeType: rand(cakeTypes),
    quantity: isB2B ? Math.floor(Math.random() * 5) + 2 : 1,
    price: Math.floor(Math.random() * 200) + 50,
    deliveryDate: deliveryDate.toISOString().split('T')[0],
    deliveryMethod: Math.random() > 0.5 ? 'pickup' : 'delivery',
    status: 'new' as OrderStatus,
    notes: Math.random() > 0.7 ? 'Специални изисквания' : undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const SPEEDS = [
  { label: 'Бавно', ms: 8000 },
  { label: 'Нормално', ms: 4000 },
  { label: 'Бързо', ms: 1800 },
] as const;

export function OrderSimulation({ setOrders }: OrderSimulationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [pulseCount, setPulseCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const push = (silent = false) => {
    const order = generateRandomOrder();
    setOrders((prev) => [order, ...prev]);
    setPulseCount((n) => n + 1);
    if (!silent) {
      toast.success('Нова поръчка', {
        description: `${order.customer.name} · ${order.cakeType} · ${order.platform}`,
        duration: 3500,
      });
    }
  };

  const burst = () => {
    const n = 5;
    Array.from({ length: n }).forEach((_, i) => setTimeout(() => push(i > 0), i * 220));
    toast.info(`Burst: ${n} поръчки`, { duration: 2500 });
  };

  // Auto-stream timer
  useEffect(() => {
    if (!isStreaming) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    const ms = SPEEDS[speedIdx].ms;
    timerRef.current = setInterval(() => push(true), ms);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStreaming, speedIdx]);

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className={`relative inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all sm:px-4 ${
          isStreaming
            ? 'border-rose bg-rose text-cream shadow-warm'
            : 'border-chocolate/20 bg-white text-chocolate hover:border-chocolate'
        }`}
      >
        <span className="relative flex h-2 w-2">
          {isStreaming && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream opacity-75" />
          )}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${isStreaming ? 'bg-cream' : 'bg-chocolate/60'}`} />
        </span>
        <span className="hidden sm:inline">{isStreaming ? 'На живо' : 'Симулация'}</span>
        <Sliders className="h-3.5 w-3.5 sm:ml-1" />
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-chocolate/20 backdrop-blur-sm sm:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-chocolate/10 bg-cream shadow-warm-lg sm:absolute sm:inset-auto sm:right-0 sm:top-[calc(100%+0.5rem)] sm:w-[20rem]"
            >
              <div className="flex items-center justify-between border-b border-chocolate/10 px-5 py-3">
                <span className="font-serif text-sm font-bold text-chocolate">Симулация на поръчки</span>
                <button onClick={() => setIsOpen(false)} className="text-chocolate/60 hover:text-chocolate">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 p-5">
                {/* Live stream toggle */}
                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-chocolate">Поток на живо</div>
                    <div className="text-[0.7rem] text-chocolate/50">
                      Auto-generate every {SPEEDS[speedIdx].ms / 1000}s
                    </div>
                  </div>
                  <button
                    onClick={() => setIsStreaming((v) => !v)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                      isStreaming ? 'bg-rose text-cream' : 'bg-chocolate/10 text-chocolate hover:bg-chocolate/15'
                    }`}
                  >
                    {isStreaming ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
                  </button>
                </div>

                {/* Speed */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-chocolate/50">
                    <span>Скорост</span>
                    <span>{SPEEDS[speedIdx].label}</span>
                  </div>
                  <div className="flex rounded-full border border-chocolate/10 p-0.5">
                    {SPEEDS.map((s, i) => (
                      <button
                        key={s.label}
                        onClick={() => setSpeedIdx(i)}
                        className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-all ${
                          speedIdx === i ? 'bg-chocolate text-cream' : 'text-chocolate/60 hover:text-chocolate'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => push()}
                    className="rounded-full bg-chocolate px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-transform hover:-translate-y-0.5"
                  >
                    + 1 поръчка
                  </button>
                  <button
                    onClick={burst}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-chocolate/20 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-chocolate transition-colors hover:bg-chocolate hover:text-cream"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Burst × 5
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2 border-t border-chocolate/10 pt-3 text-center">
                  <div>
                    <div className="font-serif text-2xl font-bold text-chocolate">{pulseCount}</div>
                    <div className="text-[0.6rem] uppercase tracking-[0.22em] text-chocolate/50">Сесия</div>
                  </div>
                  <div>
                    <div className={`font-serif text-2xl font-bold ${isStreaming ? 'text-rose' : 'text-chocolate/40'}`}>
                      {isStreaming ? 'LIVE' : 'OFF'}
                    </div>
                    <div className="text-[0.6rem] uppercase tracking-[0.22em] text-chocolate/50">Статус</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
