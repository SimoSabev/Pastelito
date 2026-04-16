'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order } from '@/types/order';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  getDay,
} from 'date-fns';
import { bg } from 'date-fns/locale';
import { useLang } from '@/components/i18n/LangProvider';

interface CalendarViewProps {
  orders: Order[];
  onOrderClick: (order: Order) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CalendarView({ orders, onOrderClick }: CalendarViewProps) {
  const { t, lang } = useLang();
  const locale = lang === 'bg' ? bg : undefined;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Leading pad for Monday-first week
  const leadingPad = (getDay(monthStart) + 6) % 7;

  const ordersByDay = useMemo(() => {
    const map = new Map<string, Order[]>();
    for (const o of orders) {
      const k = o.deliveryDate;
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(o);
    }
    return map;
  }, [orders]);

  const getOrdersForDay = (day: Date) => ordersByDay.get(format(day, 'yyyy-MM-dd')) ?? [];
  const selectedOrders = getOrdersForDay(selectedDay);

  const weekDaysShort = t.calendar.weekDaysShort;
  const weekDays = t.calendar.weekDays;

  return (
    <div className="rounded-3xl border border-chocolate/10 bg-white shadow-warm">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-chocolate/10 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-chocolate text-cream">
            <CalendarIcon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/50">
              {t.calendar.label}
            </div>
            <h2 className="truncate font-serif text-lg font-bold text-chocolate sm:text-xl">
              {format(currentDate, 'LLLL yyyy', { locale })}
            </h2>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
            aria-label={t.calendar.prev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-chocolate/15 text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate/5"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentDate(new Date());
              setSelectedDay(new Date());
            }}
            className="hidden rounded-full border border-chocolate/15 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate/5 sm:inline-flex"
          >
            {t.calendar.today}
          </button>
          <button
            type="button"
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            aria-label={t.calendar.next}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-chocolate/15 text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate/5"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday strip */}
      <div className="grid grid-cols-7 gap-1 px-2 pt-3 sm:gap-2 sm:px-4">
        {weekDaysShort.map((d, i) => (
          <div
            key={i}
            className="py-2 text-center text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-chocolate/50 sm:text-xs"
          >
            <span className="sm:hidden">{d}</span>
            <span className="hidden sm:inline">{weekDays[i]}</span>
          </div>
        ))}
      </div>

      {/* Grid — mobile: dots only | desktop: full cells */}
      <div className="grid grid-cols-7 gap-1 px-2 pb-3 sm:gap-2 sm:px-4 sm:pb-4">
        {/* Leading empties */}
        {Array.from({ length: leadingPad }).map((_, i) => (
          <div key={`pad-${i}`} className="aspect-square sm:aspect-auto sm:min-h-[96px]" />
        ))}

        {days.map((day, index) => {
          const dayOrders = getOrdersForDay(day);
          const isToday = isSameDay(day, new Date());
          const isSelected = isSameDay(day, selectedDay);
          const dim = !isSameMonth(day, currentDate);

          return (
            <motion.button
              key={day.toISOString()}
              type="button"
              onClick={() => setSelectedDay(day)}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.008, 0.2), duration: 0.4, ease: EASE }}
              className={[
                'group relative flex flex-col items-center gap-1 rounded-2xl p-1.5 text-left transition-all',
                'aspect-square sm:aspect-auto sm:min-h-[96px] sm:items-stretch sm:p-2',
                isSelected
                  ? 'bg-chocolate text-cream shadow-warm'
                  : isToday
                    ? 'bg-chocolate/5 ring-1 ring-chocolate/30'
                    : 'hover:bg-chocolate/5',
                dim && !isSelected && 'opacity-40',
              ].join(' ')}
            >
              <div
                className={[
                  'font-serif text-base font-bold leading-none sm:text-sm',
                  isSelected ? 'text-cream' : isToday ? 'text-chocolate' : 'text-chocolate/80',
                ].join(' ')}
              >
                {format(day, 'd')}
              </div>

              {/* Mobile: dots */}
              {dayOrders.length > 0 && (
                <div className="flex gap-0.5 sm:hidden">
                  {dayOrders.slice(0, 3).map((_, i) => (
                    <span
                      key={i}
                      className={[
                        'h-1.5 w-1.5 rounded-full',
                        isSelected ? 'bg-cream' : 'bg-rose',
                      ].join(' ')}
                    />
                  ))}
                  {dayOrders.length > 3 && (
                    <span
                      className={[
                        'text-[0.55rem] font-bold leading-none',
                        isSelected ? 'text-cream/90' : 'text-chocolate/60',
                      ].join(' ')}
                    >
                      +{dayOrders.length - 3}
                    </span>
                  )}
                </div>
              )}

              {/* Desktop: order chips */}
              <div className="hidden w-full space-y-1 sm:block">
                {dayOrders.slice(0, 3).map((order) => (
                  <button
                    key={order.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOrderClick(order);
                    }}
                    className={[
                      'block w-full rounded-lg px-2 py-1 text-left text-[0.65rem] leading-tight transition-colors',
                      isSelected
                        ? 'bg-cream/15 text-cream hover:bg-cream/25'
                        : 'bg-cream/70 text-chocolate hover:bg-cream',
                    ].join(' ')}
                  >
                    <div className="truncate font-semibold">{order.customer.name}</div>
                    <div className={['truncate', isSelected ? 'text-cream/70' : 'text-chocolate/55'].join(' ')}>
                      {order.cakeType}
                    </div>
                  </button>
                ))}
                {dayOrders.length > 3 && (
                  <div
                    className={[
                      'text-center text-[0.6rem] font-semibold uppercase tracking-[0.18em]',
                      isSelected ? 'text-cream/80' : 'text-chocolate/50',
                    ].join(' ')}
                  >
                    +{dayOrders.length - 3} {t.calendar.more}
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile selected-day list */}
      <div className="border-t border-chocolate/10 px-4 py-4 sm:hidden">
        <div className="mb-3 flex items-baseline justify-between">
          <div>
            <div className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-chocolate/50">
              {t.calendar.selected}
            </div>
            <h3 className="font-serif text-lg font-bold text-chocolate">
              {format(selectedDay, 'd LLLL', { locale })}
            </h3>
          </div>
          <div className="rounded-full bg-chocolate/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-chocolate">
            {selectedOrders.length} {selectedOrders.length === 1 ? t.calendar.one : t.calendar.many}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedOrders.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-dashed border-chocolate/15 bg-cream/40 px-4 py-6 text-center text-sm text-chocolate/50"
            >
              {t.calendar.empty}
            </motion.div>
          ) : (
            <motion.ul
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              {selectedOrders.map((order, i) => (
                <motion.li
                  key={order.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4, ease: EASE }}
                >
                  <button
                    type="button"
                    onClick={() => onOrderClick(order)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-chocolate/10 bg-cream/40 p-3 text-left transition-colors hover:border-chocolate/30 hover:bg-cream"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose font-serif text-sm font-bold text-cream">
                      {order.customer.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-chocolate">
                        {order.customer.name}
                      </div>
                      <div className="truncate text-xs text-chocolate/60">{order.cakeType}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-serif text-sm font-bold text-chocolate">{order.price} {t.common.currency}</div>
                      <div className="text-[0.6rem] uppercase tracking-[0.18em] text-chocolate/45">
                        {order.quantity} {t.calendar.pcs}
                      </div>
                    </div>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
