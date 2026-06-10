"use client"
import { useState } from "react"
import MetricCard from "@/components/dashboard/MetricCard"
import IncomeExpenseChart from "@/components/dashboard/IncomeExpenseChart"
import BudgetProgress from "@/components/dashboard/BudgetProgress"
import RecentTransactions from "@/components/dashboard/RecentTransactions"
import AddExpenseModal from "@/components/dashboard/AddExpenseModal"
import { Transaction, initialTransactions, initialBudgets } from "@/components/dashboard/data"

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const [budgets, setBudgets] = useState(initialBudgets)
  const [modalOpen, setModalOpen] = useState(false)

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  const handleAddTransaction = (tx: Omit<Transaction, "id" | "date">) => {
    const newTx: Transaction = {
      ...tx,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    }
    setTransactions((prev) => [newTx, ...prev])
    setModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-medium text-white">Dashboard</h1>
          <p className="text-sm text-neutral-400 mt-0.5">June 2026</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <span className="text-lg leading-none">+</span> Add Expense
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <MetricCard
          label="Total Balance"
          value={balance}
          change="+3.2% this month"
          changeType="positive"
        />
        <MetricCard
          label="Total Income"
          value={totalIncome}
          change="+$500 vs last month"
          changeType="positive"
          valueColor="text-emerald-400"
        />
        <MetricCard
          label="Total Expenses"
          value={totalExpenses}
          change="+$180 vs last month"
          changeType="negative"
          valueColor="text-orange-400"
        />
      </div>

      {/* Chart + Budget */}
      <div className="grid grid-cols-[1.4fr_1fr] gap-4 mb-6">
        <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl p-5">
          <p className="text-xs text-neutral-500 uppercase tracking-wider font-medium mb-4">
            Income vs Expenses
          </p>
          <IncomeExpenseChart />
        </div>
        <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl p-5">
          <p className="text-xs text-neutral-500 uppercase tracking-wider font-medium mb-4">
            Budget Progress
          </p>
          <BudgetProgress budgets={budgets} transactions={transactions} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl p-5">
        <p className="text-xs text-neutral-500 uppercase tracking-wider font-medium mb-4">
          Recent Transactions
        </p>
        <RecentTransactions transactions={transactions} />
      </div>

      {/* Add Expense Modal */}
      <AddExpenseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  )
}