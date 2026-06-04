import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import DashboardCard from './DashboardCard';

type EmployeeCardProps = {
  name: string;
  role: string;
  detail: string;
  status: string;
  seed: string;
};

export default function EmployeeCard({ name, role, detail, status, seed }: EmployeeCardProps) {
  return (
    <DashboardCard className="p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
      <div className="flex items-center gap-3">
        <Avatar className="size-11 border border-slate-100">
          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} />
          <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-950">{name}</p>
          <p className="truncate text-xs text-slate-500">{role}</p>
          <p className="mt-1 truncate text-xs text-slate-400">{detail}</p>
        </div>
        <Badge className="rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-50">{status}</Badge>
      </div>
    </DashboardCard>
  );
}
