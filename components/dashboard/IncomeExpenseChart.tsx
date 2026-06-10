"use client"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js"
import { Bar } from "react-chartjs-2"

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const incomeData = [5800, 5800, 6000, 6200, 6000, 6500]
const expenseData = [1900, 2100, 1800, 2300, 1950, 2220]

export default function IncomeExpenseChart() {
  return (
    <>
      {/* Legend */}
      <div className="flex gap-4 mb-3 text-xs text-neutral-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm inline-block bg-emerald-500" />
          Income
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm inline-block bg-orange-500" />
          Expenses
        </span>
      </div>

      <div className="h-[200px]">
        <Bar
          data={{
            labels,
            datasets: [
              {
                label: "Income",
                data: incomeData,
                backgroundColor: "#1D9E75",
                borderRadius: 4,
              },
              {
                label: "Expenses",
                data: expenseData,
                backgroundColor: "#D85A30",
                borderRadius: 4,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: "#888780", font: { size: 11 } },
              },
              y: {
                grid: { color: "rgba(136,135,128,0.15)" },
                ticks: {
                  color: "#888780",
                  font: { size: 11 },
                  callback: (v) => `$${Number(v) / 1000}k`,
                },
              },
            },
          }}
        />
      </div>
    </>
  )
}