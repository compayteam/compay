'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

interface DashboardDateRangeFilterProps {
  from: string;
  to: string;
}

export function DashboardDateRangeFilter({ from, to }: DashboardDateRangeFilterProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [range, setRange] = useState({ from, to });

  const updateRange = (nextFrom: string, nextTo: string) => {
    const normalizedFrom = nextFrom <= nextTo ? nextFrom : nextTo;
    const normalizedTo = nextFrom <= nextTo ? nextTo : nextFrom;

    startTransition(() => {
      router.replace(`/dashboard?from=${normalizedFrom}&to=${normalizedTo}`, { scroll: false });
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <label className="relative block">
        <span className="sr-only">시작일</span>
        <input
          type="date"
          value={range.from}
          onChange={(event) => {
            const nextFrom = event.target.value;
            const nextRange = { ...range, from: nextFrom };
            setRange(nextRange);
            updateRange(nextRange.from, nextRange.to);
          }}
          className="h-14 min-w-[190px] appearance-none rounded-2xl border border-slate-200 bg-white px-5 pr-12 text-base font-medium text-slate-700 shadow-sm outline-none transition focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .93 1.18l-4.18 3.3a.75.75 0 0 1-.93 0l-4.18-3.3a.75.75 0 0 1-.12-1.05Z" clipRule="evenodd" />
          </svg>
        </span>
      </label>

      <label className="relative block">
        <span className="sr-only">종료일</span>
        <input
          type="date"
          value={range.to}
          onChange={(event) => {
            const nextTo = event.target.value;
            const nextRange = { ...range, to: nextTo };
            setRange(nextRange);
            updateRange(nextRange.from, nextRange.to);
          }}
          className="h-14 min-w-[190px] appearance-none rounded-2xl border border-slate-200 bg-white px-5 pr-12 text-base font-medium text-slate-700 shadow-sm outline-none transition focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .93 1.18l-4.18 3.3a.75.75 0 0 1-.93 0l-4.18-3.3a.75.75 0 0 1-.12-1.05Z" clipRule="evenodd" />
          </svg>
        </span>
      </label>

      {isPending ? <span className="text-sm text-slate-400">불러오는 중</span> : null}
    </div>
  );
}