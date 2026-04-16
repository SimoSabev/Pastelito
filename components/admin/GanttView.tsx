'use client';

import { Order, Platform } from '@/types/order';
import { Card, CardContent } from '@/components/ui/card';
import { format, differenceInDays, addDays } from 'date-fns';
import { useLang } from '@/components/i18n/LangProvider';

interface GanttViewProps {
  orders: Order[];
  onOrderClick: (order: Order) => void;
}

const PLATFORM_COLOR: Record<string, string> = {
  gmail: 'bg-red-500',
  viber: 'bg-purple-500',
  whatsapp: 'bg-green-500',
  facebook: 'bg-blue-500',
  phone: 'bg-gray-500',
};

export function GanttView({ orders, onOrderClick }: GanttViewProps) {
  const { t } = useLang();

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(a.deliveryDate).getTime() - new Date(b.deliveryDate).getTime()
  );

  const dates = sortedOrders.map((o) => new Date(o.deliveryDate));
  const minDate = dates.length ? new Date(Math.min(...dates.map((d) => d.getTime()))) : new Date();
  const maxDate = dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : new Date();
  const totalDays = differenceInDays(maxDate, minDate) + 1;

  const getOrderPosition = (order: Order) => {
    const deliveryDate = new Date(order.deliveryDate);
    const daysFromStart = differenceInDays(deliveryDate, minDate);
    const widthPercent = Math.max((1 / totalDays) * 100, 5);
    const leftPercent = (daysFromStart / totalDays) * 100;
    return { left: leftPercent, width: widthPercent };
  };

  const getPlatformColor = (platform: string) => PLATFORM_COLOR[platform] || 'bg-gray-400';

  return (
    <Card>
      <CardContent className="p-6 overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="flex items-center mb-4 pb-2 border-b">
            <div className="w-48 flex-shrink-0 font-medium">{t.admin.gantt.orderLabel}</div>
            <div className="flex-1 relative h-8">
              {Array.from({ length: Math.min(totalDays, 14) }).map((_, i) => {
                const date = addDays(minDate, i);
                return (
                  <div
                    key={i}
                    className="absolute text-xs text-gray-400 transform -translate-x-1/2"
                    style={{ left: `${(i / Math.min(totalDays, 14)) * 100}%` }}
                  >
                    {format(date, 'dd/MM')}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {sortedOrders.map((order) => {
              const pos = getOrderPosition(order);
              return (
                <div key={order.id} className="flex items-center">
                  <div className="w-48 flex-shrink-0 pr-4">
                    <div className="font-medium text-sm truncate">{order.customer.name}</div>
                    <div className="text-xs text-gray-500 truncate">{order.cakeType}</div>
                  </div>
                  <div className="flex-1 relative h-10 bg-gray-100 rounded-lg overflow-hidden">
                    <button
                      onClick={() => onOrderClick(order)}
                      className={`absolute h-full rounded-lg text-white text-xs flex items-center px-2 hover:opacity-80 transition-opacity ${getPlatformColor(order.platform)}`}
                      style={{
                        left: `${pos.left}%`,
                        width: `${Math.max(pos.width, 8)}%`,
                      }}
                    >
                      <span className="truncate">{order.cakeType}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t flex flex-wrap gap-4">
            <div className="text-sm font-medium text-gray-500">{t.admin.gantt.platformsLegend}</div>
            {(['gmail', 'viber', 'whatsapp', 'facebook', 'phone'] as Platform[]).map((platform) => (
              <div key={platform} className="flex items-center gap-1 text-xs">
                <div className={`w-3 h-3 rounded ${getPlatformColor(platform)}`} />
                <span>{t.admin.platforms[platform]}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
