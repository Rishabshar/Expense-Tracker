type Props = {
  label: string
  value: number
  change: string
  changeType: "positive" | "negative"
  valueColor?: string
}

export default function MetricCard({ label, value, change, changeType, valueColor = "text-white" }: Props) {
  return (
    <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl p-4">
      <p className="text-xs text-neutral-500 mb-2">{label}</p>
      <p className={`text-2xl font-medium ${valueColor}`}>
        ${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <p className={`text-xs mt-1 ${changeType === "positive" ? "text-emerald-400" : "text-orange-400"}`}>
        {changeType === "positive" ? "↑" : "↑"} {change}
      </p>
    </div>
  )
}