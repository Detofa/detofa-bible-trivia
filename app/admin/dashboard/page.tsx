"use client";

import { useEffect, useState } from "react";
import { AdminSection } from "@/components/AdminSection";
import { fetchDailyVisits, type DailyVisits } from "@/lib/auth-client";

export default function AdminDashboardPage() {
  return (
    <AdminSection title="Visit dashboard" permission="view_analytics">
      <VisitDashboard />
    </AdminSection>
  );
}

function VisitDashboard() {
  const [report, setReport] = useState<DailyVisits | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void fetchDailyVisits()
      .then((nextReport) => {
        if (active) setReport(nextReport);
      })
      .catch((caught: unknown) => {
        if (active) {
          setError(
            caught instanceof Error
              ? caught.message
              : "Could not load visit statistics.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Website visits</h1>
          <p className="mt-1 text-sm text-muted">
            Daily page views · last 7 days · UTC+02:00
          </p>
        </div>
        {report ? (
          <div className="rounded-2xl bg-cream px-5 py-3">
            <p className="text-sm text-muted">Page views in this period</p>
            <p className="text-3xl font-bold">{report.total.toLocaleString()}</p>
          </div>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-incorrect">
          {error}
        </p>
      ) : null}
      {!report && !error ? (
        <p className="mt-5 text-sm text-muted">Loading visits…</p>
      ) : null}
      {report ? <VisitsChart report={report} /> : null}
    </section>
  );
}

function VisitsChart({ report }: { report: DailyVisits }) {
  const maxCount = Math.max(1, ...report.visits.map((visit) => visit.count));
  const chartTop = 24;
  const chartBase = 170;
  const chartHeight = chartBase - chartTop;

  return (
    <figure className="mt-5 overflow-hidden rounded-2xl bg-cream p-3 sm:p-5">
      <svg
        role="img"
        aria-label={`Daily page views for the last 7 days. ${report.total} total.`}
        viewBox="0 0 700 220"
        className="w-full"
      >
        <line
          x1="22"
          y1={chartBase}
          x2="678"
          y2={chartBase}
          stroke="currentColor"
          opacity="0.25"
        />
        {report.visits.map((visit, index) => {
          const x = 40 + index * 96;
          const barHeight = (visit.count / maxCount) * chartHeight;
          const y = chartBase - barHeight;
          return (
            <g key={visit.date}>
              <rect
                x={x}
                y={y}
                width="48"
                height={barHeight}
                rx="8"
                className="fill-gold"
              >
                <title>
                  {visit.count} page views on {visit.date}
                </title>
              </rect>
              <text
                x={x + 24}
                y={Math.max(chartTop - 4, y - 8)}
                textAnchor="middle"
                className="fill-navy text-xs font-semibold"
              >
                {visit.count}
              </text>
              <text
                x={x + 24}
                y="199"
                textAnchor="middle"
                className="fill-muted text-xs"
              >
                {formatChartDate(visit.date)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-muted">
        Each bar shows recorded page views for that calendar day.
      </figcaption>
    </figure>
  );
}

function formatChartDate(dateOnly: string): string {
  const [year, month, day] = dateOnly.split("-").map(Number);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
