'use client';

import React from 'react';
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  MapPin,
  MoreHorizontal,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import CalendarCard, { type DayPlan } from './CalendarCard';
import DashboardCard from './DashboardCard';
import EmployeeCard from './EmployeeCard';
import NotificationCard from './NotificationCard';

const weekPlan: DayPlan[] = [
  {
    day: 'Mandag',
    date: '8. jun',
    shifts: [
      {
        id: 'mon-day',
        name: 'Dagvagt',
        time: '07:00-15:00',
        required: 4,
        employees: ['Anders Holm', 'Anne Iversen', 'Cecilie Brandt'],
        competences: ['SSA', 'Socialpædagog'],
        gaps: [{ amount: 1, competence: 'SSA' }],
        risk: 'medium',
      },
      {
        id: 'mon-evening',
        name: 'Aftenvagt',
        time: '14:30-22:30',
        required: 3,
        employees: ['Emil Vestergaard', 'Frederik Hansen'],
        competences: ['SSH', 'Socialpædagog'],
        gaps: [{ amount: 1, competence: 'Socialpædagog' }],
        risk: 'medium',
      },
      {
        id: 'mon-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 1,
        employees: ['Julie Rasmussen'],
        competences: ['Sygeplejerske'],
        risk: 'low',
      },
    ],
  },
  {
    day: 'Tirsdag',
    date: '9. jun',
    shifts: [
      {
        id: 'tue-day',
        name: 'Kort dag',
        time: '07:00-13:00',
        required: 3,
        employees: ['Lise Berg', 'Noah Nørgaard', 'Maja Dahl'],
        competences: ['SSA', 'SSH'],
        risk: 'low',
      },
      {
        id: 'tue-evening',
        name: 'Aftenvagt',
        time: '15:00-23:00',
        required: 3,
        employees: ['Malik Jensen', 'Sara Lind'],
        competences: ['Socialpædagog'],
        gaps: [{ amount: 1, competence: 'SSA' }],
        risk: 'medium',
      },
      {
        id: 'tue-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 1,
        employees: ['Tina Koch'],
        competences: ['SSH'],
        risk: 'low',
      },
    ],
  },
  {
    day: 'Onsdag',
    date: '10. jun',
    absence: '2 på kursus',
    shifts: [
      {
        id: 'wed-day',
        name: 'Dagvagt',
        time: '07:00-15:00',
        required: 4,
        employees: ['Peter Friis', 'Rikke Skov', 'Sofie Møller', 'Janus Bo'],
        competences: ['SSA', 'Teamleder'],
        risk: 'low',
      },
      {
        id: 'wed-evening',
        name: 'Aftenvagt',
        time: '14:00-22:00',
        required: 3,
        employees: ['Nadia Lund', 'Oscar Veje'],
        competences: ['SSH', 'Socialpædagog'],
        gaps: [{ amount: 1, competence: 'Socialpædagog' }],
        risk: 'medium',
      },
      {
        id: 'wed-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 2,
        employees: ['Julie Rasmussen'],
        competences: ['Sygeplejerske'],
        gaps: [{ amount: 1, competence: 'SSH' }],
        risk: 'critical',
      },
    ],
  },
  {
    day: 'Torsdag',
    date: '11. jun',
    absence: 'Sygdom',
    shifts: [
      {
        id: 'thu-day',
        name: 'Dagvagt',
        time: '07:00-14:00',
        required: 4,
        employees: ['Anders Holm', 'Anne Iversen', 'Lise Berg'],
        competences: ['SSA', 'SSH'],
        gaps: [{ amount: 1, competence: 'Sygeplejerske' }],
        risk: 'critical',
      },
      {
        id: 'thu-evening',
        name: 'Aftenvagt',
        time: '14:30-22:30',
        required: 3,
        employees: ['Emil Vestergaard', 'Sara Lind', 'Frederik Hansen'],
        competences: ['Socialpædagog'],
        risk: 'low',
      },
      {
        id: 'thu-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 1,
        employees: ['Tina Koch'],
        competences: ['SSH'],
        risk: 'low',
      },
    ],
  },
  {
    day: 'Fredag',
    date: '12. jun',
    shifts: [
      {
        id: 'fri-day',
        name: 'Dagvagt',
        time: '07:00-15:00',
        required: 4,
        employees: ['Cecilie Brandt', 'Noah Nørgaard', 'Maja Dahl', 'Peter Friis'],
        competences: ['SSA', 'Teamleder'],
        risk: 'low',
      },
      {
        id: 'fri-evening',
        name: 'Aftenvagt',
        time: '15:00-23:00',
        required: 3,
        employees: ['Malik Jensen', 'Rikke Skov'],
        competences: ['Socialpædagog'],
        gaps: [{ amount: 1, competence: 'Vikar' }],
        risk: 'medium',
      },
      {
        id: 'fri-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 2,
        employees: ['Julie Rasmussen', 'Nadia Lund'],
        competences: ['Sygeplejerske', 'SSH'],
        risk: 'low',
      },
    ],
  },
  {
    day: 'Lørdag',
    date: '13. jun',
    shifts: [
      {
        id: 'sat-day',
        name: 'Weekend dag',
        time: '07:00-15:00',
        required: 3,
        employees: ['Sofie Møller', 'Janus Bo'],
        competences: ['SSA'],
        gaps: [{ amount: 1, competence: 'SSH' }],
        risk: 'medium',
      },
      {
        id: 'sat-evening',
        name: 'Weekend aften',
        time: '14:00-22:00',
        required: 2,
        employees: ['Oscar Veje', 'Tina Koch'],
        competences: ['Socialpædagog'],
        risk: 'low',
      },
      {
        id: 'sat-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 1,
        employees: ['Nadia Lund'],
        competences: ['SSH'],
        risk: 'low',
      },
    ],
  },
  {
    day: 'Søndag',
    date: '14. jun',
    shifts: [
      {
        id: 'sun-day',
        name: 'Weekend dag',
        time: '07:00-15:00',
        required: 3,
        employees: ['Anne Iversen', 'Peter Friis', 'Maja Dahl'],
        competences: ['SSA', 'SSH'],
        risk: 'low',
      },
      {
        id: 'sun-evening',
        name: 'Aftenvagt',
        time: '14:30-22:30',
        required: 3,
        employees: ['Emil Vestergaard', 'Frederik Hansen'],
        competences: ['Socialpædagog'],
        gaps: [{ amount: 1, competence: 'SSA' }],
        risk: 'medium',
      },
      {
        id: 'sun-night',
        name: 'Nattevagt',
        time: '23:00-07:00',
        required: 1,
        employees: ['Julie Rasmussen'],
        competences: ['Sygeplejerske'],
        risk: 'low',
      },
    ],
  },
];

const shiftTemplates = ['07:00-13:00', '07:00-14:00', '07:00-15:00', '14:00-22:00', '14:30-22:30', '15:00-23:00', '23:00-07:00'];

const reliefSuggestions = [
  { name: 'Maria Søndergaard', role: 'SSA vikar', detail: 'Ledig 07:00-15:00 · 4,2 km · 315 kr/t', status: '96%', seed: 'maria' },
  { name: 'Jonas Abel', role: 'Socialpædagog', detail: 'Hviletid OK · kendt på afdelingen · 340 kr/t', status: '91%', seed: 'jonas' },
  { name: 'Eva Kristensen', role: 'Sygeplejerske', detail: 'Kan tage nattevagt · ingen overarbejde', status: '88%', seed: 'eva' },
];

const engineRules = ['Hviletid kontrolleret', 'Ugentlige timer balanceret', 'Weekendvagter fordelt', 'Nattevagter under grænse'];

function OperationsPanel() {
  return (
    <aside className="grid gap-5 xl:w-[360px] xl:shrink-0">
      <NotificationCard
        title="Akutbemanding"
        description="Sygdom har åbnet et kritisk hul torsdag morgen. Systemet har fundet tre relevante afløsere."
        tone="red"
        icon={AlertTriangle}
      />

      <DashboardCard className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold text-slate-950">Bedste vikarforslag</p>
            <p className="mt-1 text-xs text-slate-500">Kompetence, afstand, pris og hviletid</p>
          </div>
          <Sparkles className="size-5 text-blue-600" />
        </div>
        <div className="mt-4 space-y-3">
          {reliefSuggestions.map((suggestion) => (
            <EmployeeCard key={suggestion.name} {...suggestion} />
          ))}
        </div>
        <Button className="mt-4 h-10 w-full gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700">
          <Phone className="size-4" />
          Kontakt afløsere
        </Button>
      </DashboardCard>

      <DashboardCard className="p-5">
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BrainCircuit className="size-5" />
          </div>
          <div>
            <p className="font-semibold text-slate-950">AI bemandingsmotor</p>
            <p className="text-xs text-slate-500">Optimerer før publicering</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {engineRules.map((rule) => (
            <div key={rule} className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
        <Button variant="outline" className="mt-4 h-10 w-full gap-2 rounded-2xl border-slate-200 bg-white shadow-sm">
          <Sparkles className="size-4" />
          Optimer ugeplan
        </Button>
      </DashboardCard>
    </aside>
  );
}

function SetupPanel() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <DashboardCard className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-950">Egne vagtskabeloner</p>
            <p className="mt-1 text-sm text-slate-500">Ingen hardcodede vagttyper. Opret og genbrug frit.</p>
          </div>
          <Button variant="outline" size="icon" className="rounded-2xl border-slate-200 bg-white shadow-sm" aria-label="Tilføj vagtskabelon">
            <Plus className="size-4" />
          </Button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {shiftTemplates.map((template) => (
            <Badge key={template} className="h-8 rounded-full bg-blue-50 px-3 text-blue-600 hover:bg-blue-50">
              <Clock3 className="size-3" />
              {template}
            </Badge>
          ))}
        </div>
      </DashboardCard>

      <DashboardCard className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-950">Rulplaner</p>
            <p className="mt-1 text-sm text-slate-500">Gem 2, 4, 6, 8 ugers rul eller egne mønstre.</p>
          </div>
          <Button variant="outline" size="icon" className="rounded-2xl border-slate-200 bg-white shadow-sm" aria-label="Mere om rulplaner">
            <MoreHorizontal className="size-4" />
          </Button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {['2 ugers rul', '4 ugers rul', '6 ugers rul', 'Brugerdefineret'].map((template, index) => (
            <div key={template} className="rounded-[18px] bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-950">{template}</p>
              <p className="mt-1 text-xs text-slate-500">{index === 0 ? 'Aktiv på Botilbud Solsiden' : 'Gem som skabelon'}</p>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}

export default function DashboardContent() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="min-w-0 flex-1 overflow-x-auto rounded-[22px]">
          <CalendarCard weekPlan={weekPlan} />
        </div>
        <OperationsPanel />
      </div>

      <SetupPanel />

      <div className="grid gap-5 lg:grid-cols-3">
        <NotificationCard
          title="Kompetencedækning"
          description="SSA, SSH, socialpædagog og sygeplejerske spores direkte på hver vagtblok."
          tone="blue"
          icon={ShieldCheck}
        />
        <NotificationCard
          title="Medarbejderbalance"
          description="Ansættelsesgrad, ugentlige timer og overarbejde indgår i planlægningen."
          tone="green"
          icon={Users}
        />
        <NotificationCard
          title="Vikarcenter"
          description="Matcher vikarpulje på kompetencer, lokation, pris og tilgængelighed."
          tone="orange"
          icon={MapPin}
        />
      </div>
    </div>
  );
}
