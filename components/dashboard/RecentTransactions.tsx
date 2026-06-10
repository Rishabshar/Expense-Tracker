import { Transaction } from "./data"

const categoryStyles: Record<string, { bg: string; emoji: string }> = {
  Groceries:     { bg: "bg-emerald-900/40", emoji: "🛒" },
  Transport:     { bg: "bg-orange-900/40",  emoji: "🚗" },
  Entertainment: { bg: "bg-yellow-900/40",  emoji: "📺" },
  Health:        { bg: "bg-pink-900/40",    emoji: "❤️" },
  Rent:          { bg: "bg-blue-900/40",    emoji: "🏠" },
  Income:        { bg: "bg-emerald-900/40", emoji: "💼" },
  Other:         { bg: "bg-neutral-800",    emoji: "📋" },
}

type Props = {
  transactions: Transaction[]
}

export default function RecentTransactions({ transactions }: Props) {
  return (
    <div className="divide-y divide-white/[0.06]">
      {transactions.slice(0, 8).map((tx) => {
        const style = categoryStyles[tx.category] ?? categoryStyles["Other"]
        return (
          <div key={tx.id} className="flex items-center gap-3 py-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base ${style.bg} flex-shrink-0`}>
              {style.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{tx.name}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{tx.date}</p>
            </div>
            <span className={`text-sm font-medium ${tx.type === "income" ? "text-emerald-400" : "text-orange-400"}`}>
              {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
            </span>
          </div>
        )
      })}
    </div>
  )
}