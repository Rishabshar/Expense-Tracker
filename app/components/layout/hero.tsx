// app/page.tsx
import Link from "next/link";

export default function HeroPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-6 py-20 overflow-hidden">

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(83,74,183,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(83,74,183,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,rgba(83,74,183,0.18)_0%,transparent_70%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">

        

        {/* Heading */}
        <h1 className="font-serif text-[clamp(36px,6vw,62px)] text-[#f0eeff] leading-[1.1] max-w-3xl mb-5 animate-fade-up [animation-delay:100ms]">
         Your Finance at a glance{" "}
         
        </h1>

        {/* Subtext */}
        <p className="text-[15px] text-[#888780] leading-relaxed max-w-md mb-9 font-light animate-fade-up [animation-delay:200ms]">
          Expense Tracker provides a customizable overview of your income, expenses, and budgets on a single screen. Our intuitive reports and charts make it easy to understand your spending habits and identify areas for improvement.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-center animate-fade-up [animation-delay:300ms]">
          <Link
            href="/SignUp"
            className="bg-[#534AB7] hover:bg-[#3C3489] text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5"
          >
            Get started free →
          </Link>
          <Link
            href="/demo"
            className="bg-white/[0.04] hover:bg-white/[0.08] text-[#B4B2A9] hover:text-[#f0eeff] border border-white/10 px-6 py-2.5 rounded-xl text-sm transition-all"
          >
            View demo
          </Link>
        </div>

        

        {/* Feature cards */}
       <div className="flex flex-wrap gap-3 justify-center mt-11 animate-fade-up [animation-delay:500ms]">
  {[
    { 
      title: "Have a perfect control", 
      sub: "over all your cash expenses, bank accounts, E-Wallets and crypto wallets.",
      color: "bg-blue-500",
      icon: "💳"
    },
    { 
      title: "Get a quick overview", 
      sub: "about your total incomes and expenses at a glance and in one place.",
      color: "bg-green-500",
      icon: "📊"
    },
    { 
      title: "Use our smart budgets", 
      sub: "to save money for a new car, dreamy vacation or top university.",
      color: "bg-purple-500",
      icon: "💰"
    },
  ].map((item) => (
    <div
      key={item.title}
      className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3"
    >
      {/* Icon box */}
      <div className={`w-8 h-10 rounded-lg flex items-center justify-center text-base ${item.color}`}>
        {item.icon}
      </div>

      {/* Text */}
      <div>
        <div className="text-[15px] text-[#D3D1C7] font-medium text-3xl font-bold">
          {item.title}
        </div>
        <div className="text-xs text-[#888780]">
          {item.sub}
        </div>
      </div>
    </div>
  ))}
</div>

      </div>
    </main>
  );
}