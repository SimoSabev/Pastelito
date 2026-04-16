'use client';

import { Order, OrderStatus } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  User, 
  Phone, 
  Mail, 
  Building2, 
  Cake, 
  Package, 
  Truck, 
  Calendar, 
  Banknote,
  MessageSquare,
  Clock
} from 'lucide-react';

interface OrderModalProps {
  order: Order;
  onClose: () => void;
  onUpdate: (order: Order) => void;
}

const platformLabels: Record<string, string> = {
  gmail: 'Gmail',
  viber: 'Viber',
  whatsapp: 'WhatsApp',
  facebook: 'Facebook',
  phone: 'Телефон',
};

const statusLabels: Record<OrderStatus, string> = {
  new: 'Нова',
  'in-progress': 'В процес',
  ready: 'Готова',
  delivered: 'Доставена',
};

export function OrderModal({ order, onClose, onUpdate }: OrderModalProps) {
  const handleStatusChange = (newStatus: OrderStatus) => {
    onUpdate({
      ...order,
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={order.platform}>
              {platformLabels[order.platform]}
            </Badge>
            <Badge variant={order.customer.type}>
              {order.customer.type === 'b2b' ? 'B2B' : 'B2C'}
            </Badge>
          </div>
          <DialogTitle className="font-serif text-2xl">
            Поръчка {order.id}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Customer Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-chocolate flex items-center gap-2">
              <User className="w-4 h-4" />
              Клиент
            </h4>
            <div className="bg-cream p-4 rounded-lg space-y-2">
              <p className="font-medium">{order.customer.name}</p>
              <p className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                {order.customer.phone}
              </p>
              {order.customer.email && (
                <p className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  {order.customer.email}
                </p>
              )}
              {order.customer.company && (
                <p className="flex items-center gap-2 text-sm text-gray-600">
                  <Building2 className="w-4 h-4" />
                  {order.customer.company}
                </p>
              )}
            </div>
          </div>

          {/* Order Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-chocolate flex items-center gap-2">
              <Cake className="w-4 h-4" />
              Детайли за поръчката
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-cream p-3 rounded-lg">
                <p className="text-sm text-gray-500">Вид торта</p>
                <p className="font-medium">{order.cakeType}</p>
              </div>
              <div className="bg-cream p-3 rounded-lg">
                <p className="text-sm text-gray-500">Количество</p>
                <p className="font-medium flex items-center gap-1">
                  <Package className="w-4 h-4" />
                  {order.quantity} бр.
                </p>
              </div>
              <div className="bg-cream p-3 rounded-lg">
                <p className="text-sm text-gray-500">Цена</p>
                <p className="font-medium flex items-center gap-1">
                  <Banknote className="w-4 h-4" />
                  {order.price} лв
                </p>
              </div>
              <div className="bg-cream p-3 rounded-lg">
                <p className="text-sm text-gray-500">Дата на доставка</p>
                <p className="font-medium flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {order.deliveryDate}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="space-y-3">
            <h4 className="font-bold text-chocolate flex items-center gap-2">
              <Truck className="w-4 h-4" />
              Доставка
            </h4>
            <div className="bg-cream p-4 rounded-lg">
              <p className="font-medium">
                {order.deliveryMethod === 'pickup' ? 'Вземане от място' : 'Доставка'}
              </p>
              {order.address && (
                <p className="text-sm text-gray-600 mt-1">{order.address}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="space-y-3">
              <h4 className="font-bold text-chocolate flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Бележки
              </h4>
              <div className="bg-cream p-4 rounded-lg">
                <p className="text-sm">{order.notes}</p>
              </div>
            </div>
          )}

          {/* Status Update */}
          <div className="space-y-3 pt-4 border-t">
            <h4 className="font-bold text-chocolate flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Статус
            </h4>
            <Select value={order.status} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(statusLabels) as OrderStatus[]).map((status) => (
                  <SelectItem key={status} value={status}>
                    {statusLabels[status]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={onClose}>Затвори</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}