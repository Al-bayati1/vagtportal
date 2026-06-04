import React from 'react';
import { cn } from '@/lib/utils';

type DashboardCardProps = React.ComponentProps<'div'>;

export default function DashboardCard({ className, ...props }: DashboardCardProps) {
  return (
    <div
      className={cn(
        'rounded-[22px] border border-slate-100 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]',
        className
      )}
      {...props}
    />
  );
}
