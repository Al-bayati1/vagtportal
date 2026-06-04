'use client';

import React from 'react';
import { Bell, Menu, Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between bg-[#f5f6fa] px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-2xl bg-white shadow-sm lg:hidden" aria-label="Åbn menu">
          <Menu className="size-5" />
        </Button>
        <div>
          <p className="text-xs font-semibold text-slate-400">Virksomhed</p>
          <h2 className="text-lg font-bold tracking-tight text-slate-950">Botilbud Solsiden</h2>
        </div>
      </div>

      <div className="hidden w-full max-w-md md:block">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Søg i vagtplan, medarbejdere og fravær"
            className="h-11 w-full rounded-[20px] border border-slate-100 bg-white pl-11 pr-4 text-[13px] font-medium text-slate-700 shadow-[0_12px_28px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="ml-4 flex items-center gap-3">
        <div className="relative">
          <Button variant="ghost" size="icon" className="size-11 rounded-[18px] bg-white text-slate-600 shadow-sm" aria-label="Notifikationer">
            <Bell className="size-5" />
          </Button>
          <span className="absolute right-3 top-3 size-2 rounded-full bg-red-500" />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex items-center gap-3 rounded-[20px] bg-white px-2.5 py-2 shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
              <Avatar className="size-9">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=manager" />
                <AvatarFallback>JA</AvatarFallback>
              </Avatar>
              <div className="hidden pr-2 text-left md:block">
                <p className="text-sm font-bold tracking-tight text-slate-950">Jan Andersen</p>
                <p className="text-xs text-slate-500">Driftsleder</p>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl">
            <div className="px-4 py-2">
              <p className="text-sm font-medium text-slate-950">Jan Andersen</p>
              <p className="text-xs text-slate-500">jan@solsiden.dk</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Min profil</DropdownMenuItem>
            <DropdownMenuItem>Organisation</DropdownMenuItem>
            <DropdownMenuItem>Hjælp og feedback</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Log ud</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
