'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import type {
  CategoryStatResult,
  DashboardSummary,
  DepartmentStatResult,
  SpendingAnalytics,
  TrendResult,
} from '@/features/dashboard/model/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
);

interface DashboardChartsProps {
  summary: DashboardSummary;
  spendingAnalytics: SpendingAnalytics;
  paymentTrend: TrendResult;
  categoryStats: CategoryStatResult;
  departmentStats: DepartmentStatResult;
  from: string;
  to: string;
  interval: 'DAY' | 'WEEK' | 'MONTH';
}

const currencyFormatter = new Intl.NumberFormat('ko-KR');
const percentFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function formatCurrency(value: number): string {
  return `${currencyFormatter.format(Math.round(value))}원`;
}

function formatCompactCurrency(value: number): string {
  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(1)}억 원`;
  }

  if (value >= 10000) {
    return `${Math.round(value / 10000).toLocaleString('ko-KR')}만 원`;
  }

  return formatCurrency(value);
}

function formatPeriodLabel(period: string): string {
  return new Intl.DateTimeFormat('ko-KR', { month: 'short', day: 'numeric' }).format(new Date(period));
}

function OverviewIcon({ type }: { type: 'employees' | 'meal' | 'alerts' | 'average' }) {
  const styles = {
    employees: 'bg-blue-50 text-blue-600',
    meal: 'bg-amber-50 text-amber-600',
    alerts: 'bg-rose-50 text-rose-500',
    average: 'bg-violet-50 text-violet-600',
  };

  const icons = {
    employees: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
    meal: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 10h16" />
        <path d="M6 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
        <path d="M8 3v3" />
        <path d="M16 3v3" />
      </svg>
    ),
    alerts: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.72 3h16.92a2 2 0 0 0 1.72-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      </svg>
    ),
    average: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 14h3" />
      </svg>
    ),
  };

  return <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles[type]}`}>{icons[type]}</div>;
}

function SectionCard({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[17px] font-bold text-slate-800">{title}</h3>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export function DashboardCharts({
  summary,
  spendingAnalytics,
  paymentTrend,
  categoryStats,
  departmentStats,
  from,
  to,
  interval,
}: DashboardChartsProps) {
  const [selectedInterval, setSelectedInterval] = useState<'DAY' | 'WEEK' | 'MONTH'>(interval);
  const [trendData, setTrendData] = useState(paymentTrend);
  const [isLoadingTrend, setIsLoadingTrend] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();

    const fetchTrend = async () => {
      setIsLoadingTrend(true);
      try {
        const params = new URLSearchParams({
          from,
          to,
          interval: selectedInterval,
          metric: 'AMOUNT',
        });
        const res = await fetch(`/api/v1/admin/analytics/payments/trend?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('trend fetch failed');
        const body = await res.json();
        if (!ignore) {
          setTrendData(body.data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
        }
      } finally {
        if (!ignore) {
          setIsLoadingTrend(false);
        }
      }
    };

    fetchTrend();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [from, to, selectedInterval]);

  const lineData = {
    labels: trendData.items.map((item) => formatPeriodLabel(item.period)),
    datasets: [
      {
        label: '결제 금액',
        data: trendData.items.map((item) => item.value),
        borderColor: '#4182fe',
        backgroundColor: 'rgba(65, 130, 254, 0.14)',
        fill: true,
        tension: 0.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: '#4182fe',
        pointBorderWidth: 2,
      },
    ],
  };

  const analyticsData = {
    labels: ['한도 이내', '초과', '이상거래'],
    datasets: [
      {
        data: [
          spendingAnalytics.withinLimitCount,
          spendingAnalytics.exceededLimitCount,
          spendingAnalytics.suspiciousTransactions,
        ],
        backgroundColor: ['#4182fe', '#ffdc16', '#ff8b54'],
        borderWidth: 0,
        borderRadius: 30,
        spacing: -20,
        hoverOffset: 4,
      },
    ],
  };

  const categoryLabels = categoryStats.items.map((item) => item.category_name);
  const categoryValues = categoryStats.items.map((item) => item.value);
  const categoryColors = ['#4182fe', '#7ab0ff', '#b3d2ff', '#ffdc16', '#ffe966', '#ff8b54'];
  const categoryData = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryValues,
        backgroundColor: categoryLabels.map((_, index) => categoryColors[index % categoryColors.length]),
        borderWidth: 0,
        borderRadius: 30,
        spacing: -15,
      },
    ],
  };

  const departmentData = {
    labels: departmentStats.items.map((item) => item.department_name),
    datasets: [
      {
        label: '결제 금액',
        data: departmentStats.items.map((item) => item.value),
        backgroundColor: departmentStats.items.map((_, index) => {
          const colors = ['#4182fe', '#7ab0ff', '#b3d2ff', '#d9e8ff', '#f0f5ff'];
          return colors[index % colors.length];
        }),
        borderRadius: 999,
        borderSkipped: false as const,
        barThickness: 18,
      },
    ],
  };

  const totalCategoryValue = categoryStats.items.reduce((sum, item) => sum + item.value, 0) + categoryStats.others.value;
  const analyticsRatio = spendingAnalytics.totalCount > 0
    ? spendingAnalytics.withinLimitCount / spendingAnalytics.totalCount
    : 0;
  const analyticsItems = [
    { label: '한도 이내', value: spendingAnalytics.withinLimitCount, color: '#4182fe' },
    { label: '초과', value: spendingAnalytics.exceededLimitCount, color: '#ffdc16' },
    { label: '이상거래', value: spendingAnalytics.suspiciousTransactions, color: '#ff8b54' },
  ];

  const intervalOptions: Array<{ label: string; value: 'DAY' | 'WEEK' | 'MONTH' }> = [
    { label: '일', value: 'DAY' },
    { label: '주', value: 'WEEK' },
    { label: '달', value: 'MONTH' },
  ];

  const handleIntervalChange = (nextInterval: 'DAY' | 'WEEK' | 'MONTH') => {
    setSelectedInterval(nextInterval);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-3xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-5">
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#f0f5ff]">
              <span className="text-2xl text-primary">💙</span>
            </div>
            <div>
              <strong className="block text-[22px] font-bold tracking-tight text-slate-800">{currencyFormatter.format(summary.totalEmployees)}</strong>
              <p className="mt-0.5 text-[13px] font-medium text-slate-500">총 사원</p>
            </div>
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-5">
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#fffcf0]">
              <span className="text-2xl text-point">🍔</span>
            </div>
            <div>
              <strong className="block text-[22px] font-bold tracking-tight text-slate-800">{formatCompactCurrency(summary.mealExpense)}</strong>
              <p className="mt-0.5 text-[13px] font-medium text-slate-500">이번달 식대 (만원)</p>
            </div>
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-5">
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#fff2ed]">
              <span className="text-2xl text-[#ff8b54]">🚨</span>
            </div>
            <div>
              <strong className="block text-[22px] font-bold tracking-tight text-slate-800">{currencyFormatter.format(summary.suspiciousTransactions)}</strong>
              <p className="mt-0.5 text-[13px] font-medium text-slate-500">이상 거래 (건)</p>
            </div>
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-5">
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#f5f3ff]">
              <span className="text-2xl text-[#8b5cf6]">💼</span>
            </div>
            <div>
              <strong className="block text-[22px] font-bold tracking-tight text-slate-800">{formatCurrency(summary.averagePaymentAmount).replace('원', '')}</strong>
              <p className="mt-0.5 text-[13px] font-medium text-slate-500">평균 결제 금액</p>
            </div>
          </div>
        </article>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_minmax(320px,0.85fr)]">
        <SectionCard title="Reports">
          <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
            {intervalOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleIntervalChange(option.value)}
                className={`h-9 rounded-full border px-4 text-sm font-semibold transition ${
                  selectedInterval === option.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                }`}
                disabled={isLoadingTrend}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="h-[340px]">
            <Line
              data={lineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: (context: any) => ` ${formatCurrency(Number(context.raw ?? 0))}`,
                    },
                  },
                },
                scales: {
                  x: {
                    grid: { display: false },
                    ticks: { color: '#64748b' },
                  },
                  y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(148, 163, 184, 0.18)' },
                    ticks: {
                      color: '#64748b',
                      callback: (value: any) => `${Number(value).toLocaleString('ko-KR')}`,
                    },
                  },
                },
              }}
            />
          </div>
        </SectionCard>

        <SectionCard title="Analytics">
          <div className="flex flex-col items-center gap-6">
            <div className="relative h-[270px] w-[270px]">
              <Doughnut
                data={analyticsData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '72%',
                  rotation: -120,
                  circumference: 240,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (context: any) => {
                          const value = Number(context.raw ?? 0);
                          const ratio = spendingAnalytics.totalCount > 0 ? value / spendingAnalytics.totalCount : 0;
                          return ` ${context.label ?? ''}: ${currencyFormatter.format(value)}건 (${percentFormatter.format(ratio)})`;
                        },
                      },
                    },
                  },
                }}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <strong className="text-4xl font-semibold text-slate-950">{Math.round(analyticsRatio * 100)}%</strong>
                <p className="mt-1 text-lg text-slate-500">한도 이내</p>
              </div>
            </div>

            <div className="grid w-full gap-3">
              {analyticsItems.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{currencyFormatter.format(item.value)}건</span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="카테고리별 합계">
          <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center">
            <div className="mx-auto h-[260px] w-[260px]">
              <Doughnut
                data={categoryData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '68%',
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (context: any) => {
                          const value = Number(context.raw ?? 0);
                          const ratio = totalCategoryValue > 0 ? value / totalCategoryValue : 0;
                          return ` ${context.label ?? ''}: ${formatCurrency(value)} (${percentFormatter.format(ratio)})`;
                        },
                      },
                    },
                  },
                }}
              />
            </div>
            <div className="space-y-3">
              {categoryStats.items.map((item, index) => (
                <div key={item.category_id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: categoryColors[index % categoryColors.length] }}
                    />
                    <div>
                      <p className="font-medium text-slate-900">{item.category_name}</p>
                      <p className="text-xs text-slate-500">{currencyFormatter.format(item.count)}건</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{formatCompactCurrency(item.value)}</p>
                    <p className="text-xs text-slate-500">{percentFormatter.format(item.share)}</p>
                  </div>
                </div>
              ))}
              {categoryStats.others.value > 0 ? (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-500">
                  <span>기타</span>
                  <span>{formatCompactCurrency(categoryStats.others.value)}</span>
                </div>
              ) : null}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="부서별 합계">
          <div className="h-[340px]">
            <Bar
              data={departmentData}
              options={{
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: (context: any) => ` ${formatCurrency(Number(context.raw ?? 0))}`,
                    },
                  },
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    grid: { color: 'rgba(148, 163, 184, 0.18)' },
                    ticks: {
                      color: '#64748b',
                      callback: (value: any) => `${Math.round(Number(value) / 10000)}만`,
                    },
                  },
                  y: {
                    grid: { display: false },
                    ticks: { color: '#334155' },
                  },
                },
              }}
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}