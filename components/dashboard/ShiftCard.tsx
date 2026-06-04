import { AlertTriangle, GripVertical, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type StaffingGap = {
  amount: number;
  competence: string;
};

export type ShiftCardData = {
  id: string;
  name: string;
  time: string;
  required: number;
  employees: string[];
  competences: string[];
  gaps?: StaffingGap[];
  risk?: 'low' | 'medium' | 'critical';
};

const riskStyles = {
  low: 'border-blue-100 bg-blue-50/55',
  medium: 'border-orange-100 bg-orange-50/75',
  critical: 'border-red-100 bg-red-50/80',
};

const riskPills = {
  low: 'bg-emerald-50 text-emerald-600',
  medium: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
};

export default function ShiftCard({ shift }: { shift: ShiftCardData }) {
  const filled = shift.employees.length;
  const missing = Math.max(shift.required - filled, 0);
  const risk = shift.risk ?? 'low';

  return (
    <div className={cn('rounded-[18px] border p-3 transition hover:-translate-y-0.5 hover:shadow-lg', riskStyles[risk])}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <GripVertical className="size-3.5 text-slate-300" />
            <p className="truncate text-sm font-semibold text-slate-950">{shift.name}</p>
          </div>
          <p className="mt-1 pl-5 text-xs font-medium text-slate-500">{shift.time}</p>
        </div>
        <Badge className={cn('h-6 rounded-full px-2', missing ? riskPills[risk] : 'bg-white text-slate-600 hover:bg-white')}>
          {filled}/{shift.required}
        </Badge>
      </div>

      <div className="mt-3 space-y-1.5">
        {shift.employees.map((employee) => (
          <div key={employee} className="flex items-center gap-2 rounded-xl bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
            <UserCheck className="size-3.5 text-blue-500" />
            <span className="truncate">{employee}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {shift.competences.map((competence) => (
          <span key={competence} className="rounded-full bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-500 shadow-sm">
            {competence}
          </span>
        ))}
      </div>

      {shift.gaps && (
        <div className="mt-3 space-y-1.5">
          {shift.gaps.map((gap) => (
            <div key={`${shift.id}-${gap.competence}`} className="flex items-center gap-1.5 text-xs font-semibold text-red-600">
              <AlertTriangle className="size-3.5" />
              <span>
                Mangler {gap.amount} {gap.competence}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
