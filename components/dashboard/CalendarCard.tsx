import { CalendarDays, Filter, Plus, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import DashboardCard from './DashboardCard';
import ShiftCard, { type ShiftCardData } from './ShiftCard';

export type DayPlan = {
  day: string;
  date: string;
  absence?: string;
  shifts: ShiftCardData[];
};

export default function CalendarCard({ weekPlan }: { weekPlan: DayPlan[] }) {
  return (
    <DashboardCard className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <CalendarDays className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">Vagtplan</h2>
              <p className="text-sm text-slate-500">Uge 24 · Botilbud Solsiden · alle afdelinger</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" className="h-9 gap-2 rounded-2xl border-slate-200 bg-white shadow-sm">
            <Filter className="size-4" />
            Kompetencer
          </Button>
          <Button variant="outline" className="h-9 gap-2 rounded-2xl border-slate-200 bg-white shadow-sm">
            <RotateCcw className="size-4" />
            4 ugers rul
          </Button>
          <Button className="h-9 gap-2 rounded-2xl bg-blue-600 shadow-sm hover:bg-blue-700">
            <Plus className="size-4" />
            Opret vagt
          </Button>
        </div>
      </div>

      <div className="grid min-w-[1180px] grid-cols-7 gap-3 bg-slate-50/70 p-4">
        {weekPlan.map((day) => (
          <div key={day.day} className="rounded-[20px] bg-white p-3 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-950">{day.day}</p>
                <p className="text-xs text-slate-500">{day.date}</p>
              </div>
              {day.absence && (
                <Badge className="h-auto rounded-full bg-violet-50 px-2 py-1 text-[10px] text-violet-600 hover:bg-violet-50">
                  {day.absence}
                </Badge>
              )}
            </div>
            <div className="space-y-3">
              {day.shifts.map((shift) => (
                <ShiftCard key={shift.id} shift={shift} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
