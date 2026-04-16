'use client';

import { Order, OrderStatus } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLang } from '@/components/i18n/LangProvider';

interface KanbanViewProps {
  orders: Order[];
  onOrderClick: (order: Order) => void;
  onStatusChange?: (orderId: string, newStatus: OrderStatus) => void;
}

const COLUMN_ORDER: { id: OrderStatus; color: string }[] = [
  { id: 'new', color: 'bg-blue-50' },
  { id: 'in-progress', color: 'bg-yellow-50' },
  { id: 'ready', color: 'bg-green-50' },
  { id: 'delivered', color: 'bg-gray-50' },
];

export function KanbanView({ orders, onOrderClick, onStatusChange }: KanbanViewProps) {
  const { t } = useLang();

  const columns = COLUMN_ORDER.map((col) => ({
    ...col,
    label: t.admin.kanbanColumns[col.id as keyof typeof t.admin.kanbanColumns],
  }));

  const getOrdersByStatus = (status: OrderStatus) => orders.filter((o) => o.status === status);

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    const idx = COLUMN_ORDER.findIndex((c) => c.id === current);
    return idx < COLUMN_ORDER.length - 1 ? COLUMN_ORDER[idx + 1].id : null;
  };

  const getPrevStatus = (current: OrderStatus): OrderStatus | null => {
    const idx = COLUMN_ORDER.findIndex((c) => c.id === current);
    return idx > 0 ? COLUMN_ORDER[idx - 1].id : null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {columns.map((column) => {
        const columnOrders = getOrdersByStatus(column.id);

        return (
          <div key={column.id} className={`${column.color} rounded-xl p-4`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-chocolate">{column.label}</h3>
              <Badge variant="outline" className="bg-white">
                {columnOrders.length}
              </Badge>
            </div>

            <div className="space-y-3">
              {columnOrders.map((order) => {
                const nextStatus = getNextStatus(order.status);
                const prevStatus = getPrevStatus(order.status);

                return (
                  <motion.div
                    key={order.id}
                    layoutId={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  >
                    <div className="w-full bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow relative group">
                      <button
                        onClick={() => onOrderClick(order)}
                        className="w-full text-left cursor-pointer focus:outline-none"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant={order.platform}>{t.admin.platforms[order.platform]}</Badge>
                          <Badge variant={order.customer.type}>
                            {order.customer.type === 'b2b' ? 'B2B' : 'B2C'}
                          </Badge>
                        </div>

                        <div className="font-medium text-chocolate mb-1">{order.customer.name}</div>

                        <div className="text-sm text-gray-600 mb-2 truncate">{order.cakeType}</div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">
                            {order.quantity} {t.admin.pieces}
                          </span>
                          <span className="font-bold text-chocolate">
                            {order.price} {t.admin.currency}
                          </span>
                        </div>

                        <div className="mt-2 text-xs text-gray-400">{order.deliveryDate}</div>
                      </button>

                      {onStatusChange && (
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          {prevStatus ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onStatusChange(order.id, prevStatus);
                              }}
                              className="pointer-events-auto bg-white shadow-md rounded-full p-1 -ml-3 text-chocolate hover:text-chocolate-light hover:scale-110 active:scale-95 transition-all"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                          ) : (
                            <div />
                          )}

                          {nextStatus ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onStatusChange(order.id, nextStatus);
                              }}
                              className="pointer-events-auto bg-white shadow-md rounded-full p-1 -mr-3 text-chocolate hover:text-chocolate-light hover:scale-110 active:scale-95 transition-all"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          ) : (
                            <div />
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {columnOrders.length === 0 && (
                <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
                  {t.admin.kanbanEmpty}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
