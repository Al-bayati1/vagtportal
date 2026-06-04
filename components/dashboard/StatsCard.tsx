import React from 'react';
import { cn } from '@/lib/utils';
import DashboardCard from './DashboardCard';

type Tone = 'blue' | 'green' | 'orange' | 'red' | 'purple';

const toneStyles = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  orange: 'bg-orange-50 text-orange-600',
  red: 'bg-red-50 text-red-600',
  purple: 'bg-violet-50 text-violet-600',
};

type StatsCardProps = {
  label: string;
  value: string;
  detail: string;
  tone: Tone;
  icon: React.ElementType;
};

export default function StatsCard({ label, value, detail, tone, icon: Icon }: StatsCardProps) {
  return (
    <DashboardCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[12px] font-bold text-slate-500">{label}</p>
          <p className="mt-3 text-[28px] font-bold leading-none tracking-tight text-slate-950">{value}</p>
          <p className="mt-3 truncate text-xs font-medium text-slate-400">{detail}</p>
        </div>
        <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-2xl', toneStyles[tone])}>
          <Icon className="size-5" />
        </div>
      </div>
    </DashboardCard>
  );
}
