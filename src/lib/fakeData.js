// lib/fakeData.js
// ─────────────────────────────────────────────────────────────
// Generates lightweight mock data for the dashboard components
// (no ShadCN, just plain JS + Tailwind-styled UI).

function currency(amount) {
  return "$" + Math.round(amount).toLocaleString("en-US");
}

/* ─ KPI SNAPSHOT ──────────────────────────────────────────── */
function generateKpis() {
  return {
    "cash on hand": currency(Math.random() * 500_000),
    "revenue ytd": currency(Math.random() * 2_000_000),
    "open deals": Math.round(Math.random() * 120).toString(),
    "low-stock skus": Math.round(Math.random() * 25).toString(),
  };
}

/* ─ TREND DATA (last 12 months) ───────────────────────────── */
const monthLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function generateChart(months = 12) {
  const today = new Date();
  const base = Math.random() * 10_000 + 20_000;

  return Array.from({ length: months }).map((_, idx) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - (months - 1 - idx),
      1
    );

    return {
      month: monthLabels[date.getMonth()],
      value: Math.round(base + Math.sin(idx / 2) * 4_000 + Math.random() * 2_000),
    };
  });
}

/* ─ EXPORT ───────────────────────────────────────────────── */
export default {
  kpis: generateKpis(),
  chart: generateChart(),
};
