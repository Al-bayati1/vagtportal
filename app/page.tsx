'use client';

import DashboardContent from '@/components/dashboard/DashboardContent';
import DashboardStats from '@/components/dashboard/DashboardStats';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-full bg-[#f5f6fa] px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1800px] space-y-5">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="h-8 rounded-full bg-white px-3 text-slate-700 shadow-sm ring-1 ring-slate-100">
                Live bemanding
              </Badge>
              <Badge variant="outline" className="h-8 rounded-full border-emerald-100 bg-emerald-50 px-3 text-emerald-600">
                94% dækket
              </Badge>
            </div>
            <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-tight text-slate-950">Dashboard</h1>
            <p className="mt-2 max-w-3xl text-sm font-medium leading-6 text-slate-500">
              Styr ugeplan, fravær, akutte huller, rul og vikarbehov fra én samlet operationsoversigt.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-[20px] border border-slate-100 bg-white p-1 shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
              <Button variant="ghost" size="icon" aria-label="Forrige uge">
                <ChevronLeft className="size-4" />
              </Button>
              <div className="flex h-8 items-center px-3 text-sm font-semibold text-slate-700">Uge 24</div>
              <Button variant="ghost" size="icon" aria-label="Næste uge">
                <ChevronRight className="size-4" />
              </Button>
            </div>
            <Button className="h-10 gap-2 rounded-[18px] bg-blue-600 shadow-[0_12px_28px_rgba(37,99,235,0.20)] hover:bg-blue-700">
              <Sparkles className="size-4" />
              Kør AI-planlægning
            </Button>
          </div>
        </header>

        <DashboardStats />
        <DashboardContent />
      </div>
    </div>
  );
}
