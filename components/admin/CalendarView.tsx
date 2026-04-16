'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Order } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, getDay } from 'date-fns';
import { bg } from 'date-fns/locale';

interface CalendarViewProps {
  orders: Order[];
  onOrderClick: (order: Order) => void;
}

export function CalendarView({ orders, onOrderClick }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getOrdersForDay = (day: Date) => {
    return orders.filter(order => order.deliveryDate === format(day, 'yyyy-MM-dd'));
  };

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

  return (
    <Card>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="font-serif text-xl font-bold">
            {format(currentDate, 'MMMM yyyy', { locale: bg })}
          </h2>
          <button
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Week Days */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            const dayOrders = getOrdersForDay(day);
            const isToday = isSameDay(day, new Date());

            return (
              <motion.div
                key={day.toISOString()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.01 }}
                className={`min-h-[100px] p-2 border rounded-lg ${
                  isToday ? 'border-chocolate bg-chocolate/5' : 'border-gray-100'
                } ${!isSameMonth(day, currentDate) ? 'opacity-50' : ''}`}
              >
                <div className={`text-sm font-medium mb-1 ${isToday ? 'text-chocolate' : 'text-gray-700'}`}>
                  {format(day, 'd')}
                </div>
                <div className="space-y-1">
                  {dayOrders.slice(0, 3).map(order => (
                    <button
                      key={order.id}
                      onClick={() => onOrderClick(order)}
                      className="w-full text-left text-xs p-1 rounded bg-white shadow-sm hover:shadow-md transition-shadow truncate"
                    >
                      <div className="font-medium truncate">{order.customer.name}</div>
                      <div className="text-gray-500 truncate">{order.cakeType}</div>
                    </button>
                  ))}
                  {dayOrders.length > 3 && (
                    <div className="text-xs text-gray-400 text-center">
                      +{dayOrders.length - 3} още
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}