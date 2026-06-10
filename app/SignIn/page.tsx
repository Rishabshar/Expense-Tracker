"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const form = e.currentTarget

    const res = await signIn("credentials", {
      username: (form.elements.namedItem("username") as HTMLInputElement).value,
      password: (form.elements.namedItem("password") as HTMLInputElement).value,
      redirect: false,
    })

    setLoading(false)
    if (res?.error) {
      setError("Invalid username or password. Please try again.")
    } else {
      router.push("/dashboard")
    }
  }

  const inputClass = (name: string) =>
    `w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none transition-all duration-200 ${
      focused === name
        ? "border-blue-500 bg-white/[0.07] shadow-[0_0_0_3px_rgba(59,130,246,0.12)]"
        : "border-white/[0.08] hover:border-white/[0.15]"
    }`

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-[#0f0f0f] border-r border-white/[0.06] relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-60px] right-[-60px] w-[300px] h-[300px] bg-emerald-600/8 rounded-full blur-[100px] pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            E
          </div>
          <span className="text-white font-medium text-sm">ExpenseTracker</span>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 text-xs text-blue-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Your financial overview awaits
          </div>
          <h2 className="text-4xl font-semibold text-white leading-tight mb-4">
            Welcome<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              back.
            </span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
            Sign in to see your spending trends, budget progress, and everything that happened while you were away.
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-3 mt-10">
            {[
              { icon: "📊", label: "Live income vs expense chart" },
              { icon: "💰", label: "Budget progress across categories" },
              { icon: "🧾", label: "Full transaction history" },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-base">
                  {f.icon}
                </div>
                <span className="text-sm text-neutral-400">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom card */}
        <div className="relative z-10 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-neutral-500">This month's savings</span>
            <span className="text-xs text-emerald-400 font-medium">↑ 12% vs last month</span>
          </div>
          <div className="text-2xl font-semibold text-white mb-1">₹4,280</div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <div className="h-full w-[68%] bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full" />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-neutral-600">₹0</span>
            <span className="text-xs text-neutral-600">Goal: ₹6,300</span>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              E
            </div>
            <span className="text-white font-medium text-sm">ExpenseTracker</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-white mb-1">Sign in</h1>
            <p className="text-sm text-neutral-400">
              Don't have an account?{" "}
              <Link href="/SignUp" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Create one free
              </Link>
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2.5 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5">
              <span className="text-red-400 text-base mt-px">⚠</span>
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div>
              <label className="text-xs text-neutral-400 block mb-1.5 font-medium">
                Username
              </label>
              <input
                name="username"
                type="text"
                placeholder="johndoe"
                required
                autoComplete="username"
                className={inputClass("username")}
                onFocus={() => setFocused("username")}
                onBlur={() => setFocused(null)}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-neutral-400 font-medium">Password</label>
                <span className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
                  Forgot password?
                </span>
              </div>
              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className={inputClass("password")}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
              />
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border border-white/[0.15] bg-white/[0.04] accent-blue-500 cursor-pointer"
              />
              <span className="text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors">
                Remember me for 30 days
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-1 bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.25)]"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/[0.08]" />
            <span className="text-xs text-neutral-600">secure login</span>
            <div className="flex-1 h-px bg-white/[0.08]" />
          </div>

          {/* Security note */}
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-600">
            <span>🔒</span>
            <span>256-bit encrypted · Your data is safe</span>
          </div>
        </div>
      </div>
    </div>
  )
}