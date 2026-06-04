import React from 'react';
import { cn } from '@/lib/utils';
import DashboardCard from './DashboardCard';

type NotificationCardProps = {
  title: string;
  description: string;
  tone: 'blue' | 'orange' | 'red' | 'green';
  icon: React.ElementType;
};

const toneStyles = {
  blue: 'bg-blue-50 text-blue-600',
  orange: 'bg-orange-50 text-orange-600',
  red: 'bg-red-50 text-red-600',
  green: 'bg-emerald-50 text-emerald-600',
};

export default function NotificationCard({ title, description, tone, icon: Icon }: NotificationCardProps) {
  return (
    <DashboardCard className="p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
      <div className="flex gap-3">
        <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-2xl', toneStyles[tone])}>
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">{title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
        </div>
      </div>
    </DashboardCard>
  );
}
