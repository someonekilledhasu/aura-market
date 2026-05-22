import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle2, Truck, Package, XCircle, RotateCcw } from 'lucide-react';

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, className: 'bg-amber-100 text-amber-800 border-amber-200' },
  confirmed: { label: 'Confirmed', icon: CheckCircle2, className: 'bg-blue-100 text-blue-800 border-blue-200' },
  processing: { label: 'Processing', icon: RotateCcw, className: 'bg-purple-100 text-purple-800 border-purple-200' },
  shipped: { label: 'Shipped', icon: Truck, className: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  delivered: { label: 'Delivered', icon: Package, className: 'bg-green-100 text-green-800 border-green-200' },
  cancelled: { label: 'Cancelled', icon: XCircle, className: 'bg-red-100 text-red-800 border-red-200' },
};

export default function OrderStatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`gap-1 ${config.className}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </Badge>
  );
}