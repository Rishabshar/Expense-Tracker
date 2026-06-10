export type TransactionType = "income" | "expense"

export type Transaction = {
  id: string
  name: string
  amount: number
  type: TransactionType
  category: string
  date: string
}

export type Budget = {
  name: string
  limit: number
  color: string
  icon: string
}

export const initialTransactions: Transaction[] = [
  { id: "1", name: "Whole Foods Market", amount: 84.20, type: "expense", category: "Groceries", date: "Jun 07, 2026" },
  { id: "2", name: "Salary Deposit", amount: 3250.00, type: "income", category: "Income", date: "Jun 05, 2026" },
  { id: "3", name: "Netflix", amount: 15.99, type: "expense", category: "Entertainment", date: "Jun 04, 2026" },
  { id: "4", name: "Uber Ride", amount: 12.50, type: "expense", category: "Transport", date: "Jun 03, 2026" },
  { id: "5", name: "Freelance Payment", amount: 500.00, type: "income", category: "Income", date: "Jun 02, 2026" },
  { id: "6", name: "Rent", amount: 1200.00, type: "expense", category: "Rent", date: "Jun 01, 2026" },
]

export const initialBudgets: Budget[] = [
  { name: "Groceries", limit: 400, color: "#378ADD", icon: "🛒" },
  { name: "Transport", limit: 200, color: "#1D9E75", icon: "🚗" },
  { name: "Entertainment", limit: 150, color: "#7F77DD", icon: "📺" },
  { name: "Health", limit: 150, color: "#D4537E", icon: "❤️" },
  { name: "Rent", limit: 1200, color: "#BA7517", icon: "🏠" },
]