"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

interface Props {
  title: string;
  dataObject: Record<string, number>;
  /**
   * "bar"           -> vertical bar chart (good for status pipeline)
   * "horizontalBar"  -> horizontal bar chart (good for long category labels)
   * "doughnut"      -> doughnut chart (good for small proportion sets like priority)
   */
  type?: "bar" | "horizontalBar" | "doughnut";
}

const PALETTE = [
  "rgba(99, 102, 241, 0.85)", // indigo
  "rgba(34, 197, 94, 0.85)", // green
  "rgba(239, 68, 68, 0.85)", // red
  "rgba(245, 158, 11, 0.85)", // amber
  "rgba(14, 165, 233, 0.85)", // sky
  "rgba(168, 85, 247, 0.85)", // purple
];

export default function IssueAnalytics({
  title,
  dataObject,
  type = "bar",
}: Props) {
  const rawKeys = Object.keys(dataObject);
  // Display-only capitalization (e.g. "electricity" -> "Electricity").
  // Keeps rawKeys for looking up values below, so this is purely
  // cosmetic and doesn't affect data matching.
  const labels = rawKeys.map(
    (k) => k.charAt(0).toUpperCase() + k.slice(1),
  );
  const values = rawKeys.map((k) => dataObject[k]);
  const colors = labels.map((_, i) => PALETTE[i % PALETTE.length]);

  const commonLegend = {
    position: "top" as const,
    labels: {
      color: "#6b7280",
      font: { size: 12 },
      usePointStyle: true,
    },
  };

  // ---------- Doughnut (Issues by Priority) ----------
  if (type === "doughnut") {
    const data = {
      labels,
      datasets: [
        {
          label: title,
          data: values,
          backgroundColor: colors,
          borderColor: "#fff",
          borderWidth: 2,
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: commonLegend,
      },
    };

    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 className="text-base font-semibold text-textDark mb-4">{title}</h2>
        <div className="max-w-[280px] mx-auto">
          <Doughnut data={data} options={options} />
        </div>
      </div>
    );
  }

  // ---------- Bar / Horizontal Bar (Status, Category) ----------
  const isHorizontal = type === "horizontalBar";

  const data = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: colors,
        borderRadius: 6,
        barThickness: isHorizontal ? 22 : 32,
      },
    ],
  };

  const options = {
    indexAxis: isHorizontal ? ("y" as const) : ("x" as const),
    responsive: true,
    plugins: {
      legend: commonLegend,
    },
    scales: {
      x: {
        grid: { color: "rgba(0,0,0,0.04)" },
        ticks: {
          color: "#9ca3af",
          stepSize: isHorizontal ? undefined : 1,
        },
        beginAtZero: true,
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0,0,0,0.04)" },
        ticks: {
          color: "#9ca3af",
          stepSize: isHorizontal ? undefined : 1,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-base font-semibold text-textDark mb-4">{title}</h2>
      <Bar data={data} options={options} />
    </div>
  );
}