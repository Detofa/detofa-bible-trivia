import { PageVisit } from "./database/models";

const REPORTING_OFFSET_MS = 2 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export type DailyVisitCount = {
  date: string;
  count: number;
};

export async function getDailyVisits(days = 7): Promise<{
  timezone: "UTC+02:00";
  total: number;
  visits: DailyVisitCount[];
}> {
  const now = new Date();
  const reportingNow = new Date(now.getTime() + REPORTING_OFFSET_MS);
  const reportingToday = Date.UTC(
    reportingNow.getUTCFullYear(),
    reportingNow.getUTCMonth(),
    reportingNow.getUTCDate(),
  );
  const startReportingDay = reportingToday - (days - 1) * DAY_MS;
  const dailyCounts = new Map<string, number>();
  for (let day = 0; day < days; day += 1) {
    const date = new Date(startReportingDay + day * DAY_MS)
      .toISOString()
      .slice(0, 10);
    dailyCounts.set(date, 0);
  }

  const rows = await PageVisit.findAll({
    attributes: ["visitDate", "count"],
    where: { visitDate: [...dailyCounts.keys()] },
  });
  for (const row of rows) {
    if (dailyCounts.has(row.visitDate)) {
      dailyCounts.set(row.visitDate, row.count);
    }
  }

  const visits = [...dailyCounts].map(([date, count]) => ({ date, count }));
  return {
    timezone: "UTC+02:00",
    total: visits.reduce((sum, visit) => sum + visit.count, 0),
    visits,
  };
}
