"use client"
import { useState } from "react"
import { Transaction } from "./data"

type Props = {
  open: boolean
  onClose: () => void
  onAdd: (tx: Omit<Transaction, "id" | "date">) => void
}

const categories = ["Groceries", "Transport", "Entertainment", "Health", "Rent", "Other"]

export default function AddExpenseModal({ open, onClose, onAdd }: Props) {
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("Groceries")
  const [type, setType] = useState<"expense" | "income">("expense")

  if (!open) return null

  function handleSubmit() {
    if (!name.trim() || !amount) return
    onAdd({ name: name.trim(), amount: parseFloat(amount), type, category })
    setName("")
    setAmount("")
    setCategory("Groceries")
    setType("expense")
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a1a] border border-white/[0.1] rounded-2xl p-6 w-80"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-base font-medium text-white mb-5">Add Transaction</h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-neutral-400 block mb-1.5">Description</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Coffee"
              className="w-full bg-[#0f0f0f] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-neutral-400 block mb-1.5">Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full bg-[#0f0f0f] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-neutral-400 block mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#0f0f0f] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-neutral-400 block mb-1.5">Type</label>
            <div className="flex gap-2">
              <button
                onClick={() => setType("expense")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  type === "expense"
                    ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                    : "bg-white/[0.04] text-neutral-400 border border-white/[0.08]"
                }`}
              >
                Expense
              </button>
              <button
                onClick={() => setType("income")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  type === "income"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-white/[0.04] text-neutral-400 border border-white/[0.08]"
                }`}
              >
                Income
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg text-sm text-neutral-400 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2 rounded-lg text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}