import { DashboardCharts } from '@/features/dashboard/ui/DashboardCharts';
import { getDashboardSummary } from '@/services/statistics/dashboard-summary.service';
import { getSpendingAnalytics } from '@/services/statistics/spending-analytics.service';
import { getPaymentTrend } from '@/services/statistics/payment-trend.service';
import { getCategoryStats } from '@/services/statistics/category-stats.service';
import { getDepartmentStats } from '@/services/statistics/department-stats.service';
import { getFdsSummary } from '@/services/statistics/fds-summary.service';
import type { TrendInterval } from '@/services/statistics/types';

export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const unresolvedParams = await searchParams;
  
  const now = new Date();
  
  // Set default period: current month
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  // Shift by timezone if needed, simple string format:
  const offset = now.getTimezoneOffset() * 60000;
  const toISODate = (date: Date) => new Date(date.getTime() - offset).toISOString().split('T')[0];

  const defaultFrom = toISODate(firstDay);
  const defaultTo = toISODate(lastDay);
  
  const from = (unresolvedParams.from as string) ?? defaultFrom;
  const to = (unresolvedParams.to as string) ?? defaultTo;
  const interval = ((unresolvedParams.interval as string) ?? 'DAY').toUpperCase() as TrendInterval;
  const departmentId = unresolvedParams.departmentId as string | undefined;
  const status = unresolvedParams.status as string | undefined;

  const [
    summary,
    spendingAnalytics,
    paymentTrend,
    categoryStats,
    departmentStats,
    fdsSummary,
  ] = await Promise.all([
    getDashboardSummary({ from, to, departmentId, status }),
    getSpendingAnalytics({ from, to }),
    getPaymentTrend({ from, to, interval, metric: 'AMOUNT' }),
    getCategoryStats({ from, to, metric: 'AMOUNT', top: 5 }),
    getDepartmentStats({ from, to, metric: 'AMOUNT', top: 6 }),
    getFdsSummary({ from, to }),
  ]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      </div>
      
      <DashboardCharts
        summary={summary}
        spendingAnalytics={spendingAnalytics}
        paymentTrend={paymentTrend}
        categoryStats={categoryStats}
        departmentStats={departmentStats}
        fdsSummary={fdsSummary}
        from={from}
        to={to}
        interval={interval}
      />
    </div>
  );
}
