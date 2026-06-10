"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const form = e.currentTarget
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: (form.elements.namedItem("username") as HTMLInputElement).value,
        email: (form.elements.namedItem("email") as HTMLInputElement).value,
        password: (form.elements.namedItem("password") as HTMLInputElement).value,
      }),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      setError(data.error)
    } else {
      router.push("/SignIn")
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
        {/* Background glow */}
        <div className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] bg-emerald-600/8 rounded-full blur-[100px] pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            E
          </div>
          <span className="text-white font-medium text-sm">ExpenseTracker</span>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 text-xs text-emerald-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Free forever — no credit card needed
          </div>
          <h2 className="text-4xl font-semibold text-white leading-tight mb-4">
            Take control of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              your finances.
            </span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
            Track every rupee, set budgets that stick, and finally understand where your money goes each month.
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            {[
              { value: "10k+", label: "Active users" },
              { value: "₹2Cr+", label: "Tracked monthly" },
              { value: "4.9★", label: "User rating" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-semibold text-white">{s.value}</div>
                <div className="text-xs text-neutral-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
          <p className="text-sm text-neutral-300 leading-relaxed">
            "I saved ₹18,000 in my first month just by seeing where I was overspending. This app changed how I think about money."
          </p>
          <div className="flex items-center gap-2.5 mt-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-emerald-400 flex items-center justify-center text-xs font-bold text-white">
              P
            </div>
            <div>
              <div className="text-xs font-medium text-white">Priya Mehta</div>
              <div className="text-xs text-neutral-500">Product Designer, Bangalore</div>
            </div>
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
            <h1 className="text-2xl font-semibold text-white mb-1">Create your account</h1>
            <p className="text-sm text-neutral-400">Start tracking your expenses in under a minute.</p>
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
              <label className="text-xs text-neutral-400 block mb-1.5 font-medium">Username</label>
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

            {/* Email */}
            <div>
              <label className="text-xs text-neutral-400 block mb-1.5 font-medium">Email address</label>
              <input
                name="email"
                type="email"
                placeholder="john@example.com"
                required
                autoComplete="email"
                className={inputClass("email")}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-xs text-neutral-400 block mb-1.5 font-medium">Password</label>
              <input
                name="password"
                type="password"
                placeholder="Min. 8 characters"
                required
                minLength={8}
                autoComplete="new-password"
                className={inputClass("password")}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
              />
            </div>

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
                  Creating account…
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/[0.08]" />
            <span className="text-xs text-neutral-600">or</span>
            <div className="flex-1 h-px bg-white/[0.08]" />
          </div>

          {/* Sign in link */}
          <p className="text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <Link href="/SignIn" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-neutral-700 mt-6">
            By creating an account you agree to our{" "}
            <span className="text-neutral-500 cursor-pointer hover:text-neutral-400 transition-colors">Terms</span>
            {" & "}
            <span className="text-neutral-500 cursor-pointer hover:text-neutral-400 transition-colors">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  )
}