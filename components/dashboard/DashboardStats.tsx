'use client';

import React from 'react';
import {
  AlertTriangle,
  BriefcaseBusiness,
  CalendarOff,
  HeartPulse,
  Umbrella,
  UserRoundCheck,
} from 'lucide-react';
import StatsCard from './StatsCard';

type Stat = {
  label: string;
  value: string;
  detail: string;
  tone: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  icon: React.ElementType;
};

const stats: Stat[] = [
  {
    label: 'Aktive medarbejdere',
    value: '24',
    detail: '18 på plan i dag',
    tone: 'green',
    icon: UserRoundCheck,
  },
  {
    label: 'Sygemeldte',
    value: '3',
    detail: '1 akut fravær',
    tone: 'red',
    icon: HeartPulse,
  },
  {
    label: 'Ferie',
    value: '5',
    detail: '2 hele ugen',
    tone: 'purple',
    icon: Umbrella,
  },
  {
    label: 'Huller i bemanding',
    value: '9',
    detail: '6 kan dækkes internt',
    tone: 'orange',
    icon: CalendarOff,
  },
  {
    label: 'Ledige vagter',
    value: '11',
    detail: 'åbne for interne bud',
    tone: 'blue',
    icon: AlertTriangle,
  },
  {
    label: 'Vikarbehov',
    value: '4',
    detail: '3 match fundet',
    tone: 'red',
    icon: BriefcaseBusiness,
  },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {stats.map((stat) => {
        return <StatsCard key={stat.label} {...stat} />;
      })}
    </div>
  );
}
