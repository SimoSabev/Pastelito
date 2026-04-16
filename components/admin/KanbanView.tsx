'use client';

import { Order, OrderStatus } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface KanbanViewProps {
  orders: Order[];
  onOrderClick: (order: Order) => void;
  onStatusChange?: (orderId: string, newStatus: OrderStatus) => void;
}

const columns: { id: OrderStatus; label: string; color: string }[] = [
  { id: 'new', label: 'Нови', color: 'bg-blue-50' },
  { id: 'in-progress', label: 'В процес', color: 'bg-yellow-50' },
  { id: 'ready', label: 'Готови', color: 'bg-green-50' },
  { id: 'delivered', label: 'Доставени', color: 'bg-gray-50' },
];

const platformLabels: Record<string, string> = {
  gmail: 'Gmail',
  viber: 'Viber',
  whatsapp: 'WhatsApp',
  facebook: 'Facebook',
  phone: 'Телефон',
};

export function KanbanView({ orders, onOrderClick, onStatusChange }: KanbanViewProps) {
  const getOrdersByStatus = (status: OrderStatus) => {
    return orders.filter(order => order.status === status);
  };

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    const idx = columns.findIndex(c => c.id === current);
    return idx < columns.length - 1 ? columns[idx + 1].id : null;
  };

  const getPrevStatus = (current: OrderStatus): OrderStatus | null => {
    const idx = columns.findIndex(c => c.id === current);
    return idx > 0 ? columns[idx - 1].id : null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {columns.map((column) => {
        const columnOrders = getOrdersByStatus(column.id);
        
        return (
          <div key={column.id} className={`${column.color} rounded-xl p-4`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-chocolate">{column.label}</h3>
              <Badge variant="outline" className="bg-white">{columnOrders.length}</Badge>
            </div>

            <div className="space-y-3">
              {columnOrders.map((order, index) => {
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
                          <Badge variant={order.platform}>
                            {platformLabels[order.platform]}
                          </Badge>
                          <Badge variant={order.customer.type}>
                            {order.customer.type === 'b2b' ? 'B2B' : 'B2C'}
                          </Badge>
                        </div>

                        <div className="font-medium text-chocolate mb-1">
                          {order.customer.name}
                        </div>

                        <div className="text-sm text-gray-600 mb-2 truncate">
                          {order.cakeType}
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">
                            {order.quantity} бр.
                          </span>
                          <span className="font-bold text-chocolate">
                            {order.price} лв
                          </span>
                        </div>

                        <div className="mt-2 text-xs text-gray-400">
                          {order.deliveryDate}
                        </div>
                      </button>

                      {/* Quick Actions (visible on hover) */}
                      {onStatusChange && (
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          {prevStatus ? (
                            <button 
                              onClick={(e) => { e.stopPropagation(); onStatusChange(order.id, prevStatus); }}
                              className="pointer-events-auto bg-white shadow-md rounded-full p-1 -ml-3 text-chocolate hover:text-chocolate-light hover:scale-110 active:scale-95 transition-all"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                          ) : <div /> }
                          
                          {nextStatus ? (
                            <button 
                              onClick={(e) => { e.stopPropagation(); onStatusChange(order.id, nextStatus); }}
                              className="pointer-events-auto bg-white shadow-md rounded-full p-1 -mr-3 text-chocolate hover:text-chocolate-light hover:scale-110 active:scale-95 transition-all"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          ) : <div /> }
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {columnOrders.length === 0 && (
                <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
                  Няма поръчки
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}