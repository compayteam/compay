"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import type {
  CategoryStatResult,
  DashboardSummary,
  DepartmentStatResult,
  SpendingAnalytics,
  TrendResult,
  FdsSummaryResponse,
} from "@/features/dashboard/model/types";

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
  fdsSummary: FdsSummaryResponse;
  from: string;
  to: string;
  interval: "DAY" | "WEEK" | "MONTH";
}

const currencyFormatter = new Intl.NumberFormat("ko-KR");
const percentFormatter = new Intl.NumberFormat("ko-KR", {
  style: "percent",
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
    return `${Math.round(value / 10000).toLocaleString("ko-KR")}만 원`;
  }

  return formatCurrency(value);
}

function formatPeriodLabel(
  period: string,
  interval?: "DAY" | "WEEK" | "MONTH",
): string {
  const date = new Date(period);
  if (interval === "MONTH") {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "short",
    }).format(date);
  }
  return new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
  }).format(date);
}

function SectionCard({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <article className="rounded-3xl bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        {action}
      </div>
      {children}
    </article>
  );
}

export function DashboardCharts({
  summary,
  spendingAnalytics,
  paymentTrend,
  categoryStats,
  departmentStats,
  fdsSummary,
  from,
  to,
  interval,
}: DashboardChartsProps) {
  const [selectedInterval, setSelectedInterval] = useState<
    "DAY" | "WEEK" | "MONTH"
  >(interval);
  const [trendData, setTrendData] = useState(paymentTrend);
  const [isLoadingTrend, setIsLoadingTrend] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();

    const fetchTrend = async () => {
      setIsLoadingTrend(true);
      try {
        let fetchFrom = from;
        if (selectedInterval === "MONTH") {
          const toDate = new Date(to);
          const fromDate = new Date(
            toDate.getFullYear(),
            toDate.getMonth() - 11,
            1,
          );
          // Simple ISO date format YYYY-MM-DD
          fetchFrom = fromDate.toISOString().split("T")[0];
        }

        const params = new URLSearchParams({
          from: fetchFrom,
          to,
          interval: selectedInterval,
          metric: "AMOUNT",
        });
        const res = await fetch(
          `/api/v1/admin/analytics/payments/trend?${params.toString()}`,
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error("trend fetch failed");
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
    labels: trendData.items.map((item) =>
      formatPeriodLabel(item.period, selectedInterval),
    ),
    datasets: [
      {
        fill: true,
        label: "결제 금액",
        data: trendData.items.map((item) => item.value),
        borderColor: "#4182fe",
        backgroundColor: "rgba(65, 130, 254, 0.05)",
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#4182fe",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const analyticsData = {
    labels: ["한도 이내", "초과", "이상거래"],
    datasets: [
      {
        data: [
          spendingAnalytics.withinLimitCount,
          spendingAnalytics.exceededLimitCount,
          spendingAnalytics.suspiciousTransactions,
        ],
        backgroundColor: ["#4182fe", "#ffdc16", "#ff8b54"],
        borderWidth: 0,
        borderRadius: 0,
        spacing: 0,
        hoverOffset: 4,
      },
    ],
  };

  const categoryLabels = categoryStats.items.map((item) => item.category_name);
  const categoryValues = categoryStats.items.map((item) => item.value);
  const categoryColors = [
    "#4182fe",
    "#7ab0ff",
    "#b3d2ff",
    "#ffdc16",
    "#ffe966",
    "#ff8b54",
  ];
  const categoryData = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryValues,
        backgroundColor: categoryLabels.map(
          (_, index) => categoryColors[index % categoryColors.length],
        ),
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
        label: "결제 금액",
        data: departmentStats.items.map((item) => item.value),
        backgroundColor: departmentStats.items.map((_, index) => {
          const colors = [
            "#4182fe",
            "#7ab0ff",
            "#b3d2ff",
            "#d9e8ff",
            "#f0f5ff",
          ];
          return colors[index % colors.length];
        }),
        borderRadius: 999,
        borderSkipped: false as const,
        barThickness: 18,
      },
    ],
  };

  const totalCategoryValue =
    categoryStats.items.reduce((sum, item) => sum + item.value, 0) +
    categoryStats.others.value;
  const analyticsRatio =
    spendingAnalytics.totalCount > 0
      ? spendingAnalytics.withinLimitCount / spendingAnalytics.totalCount
      : 0;
  const analyticsItems = [
    {
      label: "한도 이내",
      value: spendingAnalytics.withinLimitCount,
      color: "#4182fe",
    },
    {
      label: "초과",
      value: spendingAnalytics.exceededLimitCount,
      color: "#ffdc16",
    },
    {
      label: "이상거래",
      value: spendingAnalytics.suspiciousTransactions,
      color: "#ff8b54",
    },
  ];

  const severityOrder = ["LOW", "MEDIUM", "HIGH"];
  const severityColors = {
    LOW: "#94a3b8",
    MEDIUM: "#fbbf24",
    HIGH: "#f97316",
  };

  const sortedSeverity = [...fdsSummary.by_severity].sort(
    (a, b) =>
      severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity),
  );

  const severityChartData = {
    labels: sortedSeverity.map((s) => s.severity),
    datasets: [
      {
        data: sortedSeverity.map((s) => s.count),
        backgroundColor: sortedSeverity.map(
          (s) => (severityColors as any)[s.severity],
        ),
        borderRadius: 8,
        barThickness: 32,
      },
    ],
  };

  const kpis = [
    {
      label: "총 사원",
      value: `${summary.totalEmployees}명`,
      icon: "/admin-icon/dashboard/peopleIcon.svg",
      bg: "bg-[#f4f7ff]",
      href: "/members",
    },
    {
      label: "이번 달 식대",
      value: formatCompactCurrency(summary.mealExpense),
      icon: "/admin-icon/dashboard/foodIcon.svg",
      bg: "bg-[#fffbef]",
      href: "/receipts",
    },
    {
      label: "이상 거래 (건)",
      value: `${summary.suspiciousTransactions}건`,
      icon: "/admin-icon/dashboard/alertIcon.svg",
      bg: "bg-[#fff5f2]",
      href: "/fds-logs",
    },
    {
      label: "평균 결제 금액",
      value: formatCurrency(summary.averagePaymentAmount).replace("원", ""),
      icon: "/admin-icon/dashboard/payIcon.svg",
      bg: "bg-[#e9f7ed]",
      href: "/payments",
    },
  ];

  const intervalOptions: Array<{
    label: string;
    value: "DAY" | "WEEK" | "MONTH";
  }> = [
    { label: "일", value: "DAY" },
    { label: "주", value: "WEEK" },
    { label: "달", value: "MONTH" },
  ];

  const handleIntervalChange = (nextInterval: "DAY" | "WEEK" | "MONTH") => {
    setSelectedInterval(nextInterval);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="block transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <article className="rounded-3xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border-2 border-transparent hover:border-slate-100 transition-colors h-full">
              <div className="flex items-center gap-5">
                <div
                  className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl ${kpi.bg}`}
                >
                  <Image
                    src={kpi.icon}
                    alt={kpi.label}
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <strong className="block text-[22px] font-bold tracking-tight text-slate-800 leading-tight">
                    {kpi.value}
                  </strong>
                  <p className="mt-1 text-[13px] font-medium text-slate-500">
                    {kpi.label}
                  </p>
                </div>
              </div>
            </article>
          </Link>
        ))}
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
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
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
                      label: (context: any) =>
                        ` ${formatCurrency(Number(context.raw ?? 0))}`,
                    },
                  },
                },
                scales: {
                  x: {
                    grid: { display: false },
                    ticks: { color: "#64748b" },
                  },
                  y: {
                    beginAtZero: true,
                    grid: { color: "rgba(148, 163, 184, 0.18)" },
                    ticks: {
                      color: "#64748b",
                      callback: (value: any) =>
                        `${Number(value).toLocaleString("ko-KR")}`,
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
                  cutout: "72%",
                  rotation: -120,
                  circumference: 240,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (context: any) => {
                          const value = Number(context.raw ?? 0);
                          const ratio =
                            spendingAnalytics.totalCount > 0
                              ? value / spendingAnalytics.totalCount
                              : 0;
                          return ` ${context.label ?? ""}: ${currencyFormatter.format(value)}건 (${percentFormatter.format(ratio)})`;
                        },
                      },
                    },
                  },
                }}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <strong className="text-4xl font-semibold text-slate-950">
                  {Math.round(analyticsRatio * 100)}%
                </strong>
                <p className="mt-1 text-lg text-slate-500">한도 이내</p>
              </div>
            </div>

            <div className="grid w-full gap-3">
              {analyticsItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {currencyFormatter.format(item.value)}건
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="이상거래 탐지 요약 (FDS Summary)"
        action={
          <Link
            href="/fds-logs"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500"
            title="상세 내역 보기"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        }
      >
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* 전체 알림 요약 */}
          <div className="flex flex-col justify-between rounded-3xl bg-slate-50 p-8 text-center">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                Total Alerts
              </p>
              <strong className="text-6xl font-black text-rose-500">
                {fdsSummary.total_alerts}
              </strong>
              <div className="mt-4 grid grid-cols-2 gap-4 divide-x divide-slate-200">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Review Rate
                  </p>
                  <p className="text-lg font-bold text-blue-600">
                    {Math.round(fdsSummary.reviewed_rate * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    FDS Ratio
                  </p>
                  <p className="text-lg font-bold text-rose-600">
                    {(summary.fdsRatio * 100).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-slate-600 px-2">
                <span>Location</span>
                <span>
                  {fdsSummary.by_detection_type.find(
                    (t) => t.type === "LOCATION_ANOMALY",
                  )?.count ?? 0}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold text-slate-600 px-2">
                <span>Amount</span>
                <span>
                  {fdsSummary.by_detection_type.find(
                    (t) => t.type === "AMOUNT_ANOMALY",
                  )?.count ?? 0}
                </span>
              </div>
            </div>
          </div>

          {/* 위험도별 바 차트 */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                위험도별 분포
              </h4>
              <span className="text-xs font-semibold text-slate-400">
                Total {fdsSummary.total_alerts} Cases
              </span>
            </div>

            <div className="h-[240px] w-full">
              <Bar
                data={severityChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: "#1e293b",
                      padding: 12,
                      titleFont: { size: 13, weight: "bold" },
                      bodyFont: { size: 12 },
                      cornerRadius: 12,
                      displayColors: false,
                      callbacks: {
                        label: (context) => ` ${context.raw}건 탐지됨`,
                      },
                    },
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: {
                        font: { weight: "bold", size: 11 },
                        color: "#94a3b8",
                      },
                    },
                    y: {
                      beginAtZero: true,
                      border: { display: false },
                      grid: { color: "rgba(148, 163, 184, 0.1)" },
                      ticks: {
                        stepSize: 1,
                        color: "#94a3b8",
                        font: { size: 11 },
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="카테고리별 합계">
          <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center">
            <div className="mx-auto h-[260px] w-[260px]">
              <Doughnut
                data={categoryData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: "68%",
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (context: any) => {
                          const value = Number(context.raw ?? 0);
                          const ratio =
                            totalCategoryValue > 0
                              ? value / totalCategoryValue
                              : 0;
                          return ` ${context.label ?? ""}: ${formatCurrency(value)} (${percentFormatter.format(ratio)})`;
                        },
                      },
                    },
                  },
                }}
              />
            </div>
            <div className="space-y-3">
              {categoryStats.items.map((item, index) => (
                <div
                  key={item.category_id}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{
                        backgroundColor:
                          categoryColors[index % categoryColors.length],
                      }}
                    />
                    <div>
                      <p className="font-medium text-slate-900">
                        {item.category_name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {currencyFormatter.format(item.count)}건
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      {formatCompactCurrency(item.value)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {percentFormatter.format(item.share)}
                    </p>
                  </div>
                </div>
              ))}
              {categoryStats.others.value > 0 ? (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-500">
                  <span>기타</span>
                  <span>
                    {formatCompactCurrency(categoryStats.others.value)}
                  </span>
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
                indexAxis: "y",
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: (context: any) =>
                        ` ${formatCurrency(Number(context.raw ?? 0))}`,
                    },
                  },
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    grid: { color: "rgba(148, 163, 184, 0.18)" },
                    ticks: {
                      color: "#64748b",
                      callback: (value: any) =>
                        `${Math.round(Number(value) / 10000)}만`,
                    },
                  },
                  y: {
                    grid: { display: false },
                    ticks: { color: "#334155" },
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
