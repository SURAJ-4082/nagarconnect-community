"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

interface MonthlyEntry {
  _id: number;
  count: number;
}

interface Props {
  monthlyUsers: MonthlyEntry[];
}

const MONTHS = [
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

export default function UserAnalytics({ monthlyUsers }: Props) {
  // Build a full Jan -> Dec series, filling in 0 for months with no data
  // so the line draws correctly across the whole year.
  const countsByMonth = new Array(12).fill(0);
  monthlyUsers.forEach((m) => {
    const idx = m._id - 1; // _id is 1-12
    if (idx >= 0 && idx < 12) {
      countsByMonth[idx] = m.count;
    }
  });

  const data = {
    labels: MONTHS,
    datasets: [
      {
        label: "Users Registered",
        data: countsByMonth,
        borderColor: "rgba(34, 197, 94, 1)",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        pointBackgroundColor: "rgba(34, 197, 94, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#6b7280",
          font: { size: 12 },
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx: { parsed: { y: number }; label: string }) =>
            `${ctx.label}: ${ctx.parsed.y} users`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(0,0,0,0.04)" },
        ticks: { color: "#9ca3af" },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0,0,0,0.04)" },
        ticks: {
          color: "#9ca3af",
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-base font-semibold text-textDark mb-4">
        Monthly User Registrations
      </h2>
      <Line data={data} options={options} />
    </div>
  );
}