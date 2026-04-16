'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { mockOrders } from '@/data/mockOrders';
import { Order, Platform } from '@/types/order';
import { CalendarView } from '@/components/admin/CalendarView';
import { GanttView } from '@/components/admin/GanttView';
import { KanbanView } from '@/components/admin/KanbanView';
import { OrderModal } from '@/components/admin/OrderModal';
import { OrderSimulation } from '@/components/admin/OrderSimulation';
import {
  Calendar,
  BarChart3,
  LayoutGrid,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Package,
  Coins,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { format } from 'date-fns';
import { useLang } from '@/components/i18n/LangProvider';

type ViewType = 'calendar' | 'gantt' | 'kanban';

const platformColor: Record<Platform, string> = {
  gmail: 'bg-red-100 text-red-700',
  viber: 'bg-purple-100 text-purple-700',
  whatsapp: 'bg-green-100 text-green-700',
  facebook: 'bg-blue-100 text-blue-700',
  phone: 'bg-amber-100 text-amber-700',
};

const platformHue: Record<Platform, string> = {
  gmail: '#ef4444',
  viber: '#a855f7',
  whatsapp: '#22c55e',
  facebook: '#3b82f6',
  phone: '#d4a574',
};

export default function AdminPage() {
  const { t } = useLang();
  const [view, setView] = useState<ViewType>('kanban');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [filterOpen, setFilterOpen] = useState(false);

  const views: { id: ViewType; label: string; icon: typeof Calendar }[] = [
    { id: 'calendar', label: t.admin.views.calendar, icon: Calendar },
    { id: 'gantt', label: t.admin.views.gantt, icon: BarChart3 },
    { id: 'kanban', label: t.admin.views.kanban, icon: LayoutGrid },
  ];

  const filteredOrders = useMemo(
    () => (selectedPlatform === 'all' ? orders : orders.filter((o) => o.platform === selectedPlatform)),
    [orders, selectedPlatform]
  );

  const stats = useMemo(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return {
      total: orders.length,
      today: orders.filter((o) => o.deliveryDate === today).length,
      pending: orders.filter((o) => ['new', 'in-progress'].includes(o.status)).length,
      revenue: orders.reduce((acc, o) => acc + o.price, 0),
    };
  }, [orders]);

  const byPlatform = useMemo(() => {
    const counts: Record<Platform, number> = { gmail: 0, viber: 0, whatsapp: 0, facebook: 0, phone: 0 };
    orders.forEach((o) => {
      counts[o.platform] += 1;
    });
    return counts;
  }, [orders]);

  const recentFeed = useMemo(
    () =>
      [...orders]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 6),
    [orders]
  );

  return (
    <div className="min-h-screen bg-[#F7F1E8] text-chocolate">
      {/* Top bar */}
      <header className="sticky top-20 z-30 border-b border-chocolate/10 bg-[#F7F1E8]/85 backdrop-blur">
        <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-chocolate/50">
              <span>{t.admin.systemLabel}</span>
              <span>·</span>
              <span>{t.admin.systemVersion}</span>
            </div>
            <h1 className="mt-1 truncate font-serif text-2xl font-bold leading-tight sm:text-3xl">
              {t.admin.subtitle}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-chocolate/15 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate/70 transition-colors hover:border-chocolate hover:text-chocolate sm:inline-flex"
            >
              {t.admin.siteLink} <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <OrderSimulation orders={orders} setOrders={setOrders} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[92rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        {/* Stats bento — 2 cols mobile, 4 cols desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard
            icon={Package}
            label={t.admin.stats.total.label}
            value={stats.total}
            sub={t.admin.stats.total.sub}
            tone="chocolate"
            delay={0}
          />
          <StatCard
            icon={Clock}
            label={t.admin.stats.today.label}
            value={stats.today}
            sub={t.admin.stats.today.sub}
            tone="rose"
            delay={0.05}
          />
          <StatCard
            icon={TrendingUp}
            label={t.admin.stats.pending.label}
            value={stats.pending}
            sub={t.admin.stats.pending.sub}
            tone="caramel"
            delay={0.1}
          />
          <StatCard
            icon={Coins}
            label={t.admin.stats.revenue.label}
            value={`${stats.revenue} ${t.admin.currency}`}
            sub={t.admin.stats.revenue.sub}
            tone="chocolate"
            delay={0.15}
          />
        </div>

        {/* Platform distribution strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 rounded-3xl border border-chocolate/10 bg-white p-4 sm:mt-6 sm:p-5"
        >
          <div className="mb-3 flex items-baseline justify-between">
            <div className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate/50">
              {t.admin.channelsTag}
            </div>
            <span className="text-[0.65rem] text-chocolate/40">
              {orders.length} {t.admin.totalLabel}
            </span>
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-chocolate/5">
            {(Object.keys(byPlatform) as Platform[]).map((p) => {
              const pct = orders.length ? (byPlatform[p] / orders.length) * 100 : 0;
              if (pct === 0) return null;
              return (
                <motion.div
                  key={p}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: platformHue[p] }}
                  className="h-full"
                  title={`${t.admin.platforms[p]}: ${byPlatform[p]}`}
                />
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.7rem] text-chocolate/70">
            {(Object.keys(byPlatform) as Platform[]).map((p) => (
              <span key={p} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: platformHue[p] }}
                />
                {t.admin.platforms[p]}
                <span className="text-chocolate/40">{byPlatform[p]}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* View switcher */}
          <div className="inline-flex w-full rounded-full border border-chocolate/10 bg-white p-1 sm:w-auto">
            {views.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all sm:flex-none sm:px-4 sm:py-2.5 ${
                  view === id
                    ? 'bg-chocolate text-cream shadow-warm'
                    : 'text-chocolate/60 hover:text-chocolate'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className={view === id ? 'inline' : 'hidden sm:inline'}>{label}</span>
              </button>
            ))}
          </div>

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className="inline-flex w-full items-center justify-between gap-2 rounded-full border border-chocolate/10 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-chocolate transition-colors hover:border-chocolate sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <Filter className="h-4 w-4" />
                {selectedPlatform === 'all'
                  ? t.admin.allChannels
                  : t.admin.platforms[selectedPlatform as Platform]}
              </span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${filterOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {filterOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-[calc(100%+0.5rem)] z-20 min-w-[12rem] overflow-hidden rounded-2xl border border-chocolate/10 bg-white p-1 shadow-warm-lg"
                >
                  {(['all', ...(Object.keys(platformColor) as Platform[])] as const).map((p) => (
                    <li key={p}>
                      <button
                        onClick={() => {
                          setSelectedPlatform(p);
                          setFilterOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                          selectedPlatform === p
                            ? 'bg-chocolate text-cream'
                            : 'text-chocolate/70 hover:bg-chocolate/5 hover:text-chocolate'
                        }`}
                      >
                        <span>{p === 'all' ? t.admin.allChannels : t.admin.platforms[p]}</span>
                        {p !== 'all' && <span className="opacity-60">{byPlatform[p]}</span>}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Main grid: content + live feed */}
        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_22rem]">
          {/* View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              {view === 'calendar' && <CalendarView orders={filteredOrders} onOrderClick={setSelectedOrder} />}
              {view === 'gantt' && <GanttView orders={filteredOrders} onOrderClick={setSelectedOrder} />}
              {view === 'kanban' && (
                <KanbanView
                  orders={filteredOrders}
                  onOrderClick={setSelectedOrder}
                  onStatusChange={(orderId, newStatus) => {
                    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Live feed sidebar — stacks below on mobile, side on xl+ */}
          <aside className="order-first xl:order-none">
            <div className="sticky top-[11rem] rounded-3xl border border-chocolate/10 bg-white">
              <div className="flex items-center justify-between border-b border-chocolate/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-rose" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-chocolate">
                    {t.admin.recent}
                  </span>
                </div>
                <span className="text-[0.65rem] text-chocolate/40">{t.admin.live}</span>
              </div>
              <ul className="divide-y divide-chocolate/5">
                <AnimatePresence initial={false}>
                  {recentFeed.map((o) => (
                    <motion.li
                      key={o.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="group flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-chocolate/5"
                      >
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-bold uppercase tracking-wider ${platformColor[o.platform]}`}
                        >
                          {t.admin.platforms[o.platform].slice(0, 2)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-chocolate">{o.customer.name}</div>
                          <div className="truncate text-[0.7rem] text-chocolate/55">
                            {o.cakeType} · {o.quantity} {t.admin.pieces}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="font-serif text-sm font-bold text-chocolate">
                            {o.price} {t.admin.currency}
                          </div>
                          <div className="text-[0.6rem] uppercase tracking-[0.15em] text-chocolate/40">
                            {t.admin.statuses[o.status]}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-chocolate/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {recentFeed.length === 0 && (
                <div className="px-5 py-10 text-center text-sm text-chocolate/40">{t.admin.noOrdersYet}</div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdate={(updatedOrder) => {
            setOrders(orders.map((o) => (o.id === updatedOrder.id ? updatedOrder : o)));
            setSelectedOrder(updatedOrder);
          }}
        />
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  tone,
  delay,
}: {
  icon: typeof Package;
  label: string;
  value: string | number;
  sub: string;
  tone: 'chocolate' | 'rose' | 'caramel';
  delay: number;
}) {
  const toneMap = {
    chocolate: 'bg-chocolate text-cream',
    rose: 'bg-rose text-cream',
    caramel: 'bg-caramel text-chocolate',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-chocolate/10 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-warm sm:p-5"
    >
      <div className="flex items-start justify-between">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/50">{label}</span>
        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${toneMap[tone]}`}>
          <Icon className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="mt-3 font-serif text-3xl font-bold leading-none text-chocolate sm:text-4xl">{value}</div>
      <div className="mt-1.5 text-[0.7rem] text-chocolate/45">{sub}</div>
    </motion.div>
  );
}
