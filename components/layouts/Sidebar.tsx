'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertCircle,
  BarChart3,
  Briefcase,
  Calendar,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const mainMenu = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Vagtplan', href: '/vagtplan', icon: Calendar },
  { label: 'Medarbejdere', href: '/medarbejdere', icon: Users },
  { label: 'Fravær', href: '/fravaer', icon: AlertCircle },
  { label: 'Vikarcenter', href: '/vikarcenter', icon: Briefcase },
  { label: 'Rapporter', href: '/rapporter', icon: BarChart3 },
  { label: 'Indstillinger', href: '/indstillinger', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-[210px] shrink-0 flex-col border-r border-slate-100 bg-white px-4 py-5 lg:flex">
      <div className="mb-8 flex h-12 items-center px-2">
        <div>
          <div className="text-[17px] font-extrabold tracking-tight text-slate-950">VagtPortal</div>
          <p className="mt-0.5 text-xs font-medium text-slate-400">Workforce OS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {mainMenu.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  'h-10 w-full justify-start gap-3 rounded-xl px-3 text-[13px] font-semibold text-slate-500 hover:bg-slate-50 hover:text-blue-600',
                  isActive && 'bg-blue-50 text-blue-600 shadow-[0_10px_24px_rgba(37,99,235,0.10)] hover:bg-blue-50 hover:text-blue-600'
                )}
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 pt-4">
        <Button
          variant="ghost"
          className="h-10 w-full justify-start gap-3 rounded-xl px-3 text-[13px] font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900"
        >
          <LogOut className="size-4" />
          Log ud
        </Button>
      </div>
    </aside>
  );
}
