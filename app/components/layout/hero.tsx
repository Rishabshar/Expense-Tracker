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

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[rgba(83,74,183,0.15)] border border-[rgba(83,74,183,0.4)] text-[#AFA9EC] text-xs tracking-wide px-4 py-1.5 rounded-full mb-7 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7F77DD] animate-pulse" />
          Now with AI paper generation
        </div>

        {/* Heading */}
        <h1 className="font-serif text-[clamp(36px,6vw,62px)] text-[#f0eeff] leading-[1.1] max-w-3xl mb-5 animate-fade-up [animation-delay:100ms]">
          Evaluate smarter with{" "}
          <em className="italic text-[#7F77DD]">AI-powered</em>{" "}
          education
        </h1>

        {/* Subtext */}
        <p className="text-[15px] text-[#888780] leading-relaxed max-w-md mb-9 font-light animate-fade-up [animation-delay:200ms]">
          EduEval transforms how institutions manage exams — from question paper
          generation to automated grading and deep analytics.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-center animate-fade-up [animation-delay:300ms]">
          <Link
            href="/signup"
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

        {/* Stats */}
        <div className="flex items-center gap-10 mt-14 animate-fade-up [animation-delay:400ms]">
          {[
            { num: "74+", label: "Reference papers" },
            { num: "10",  label: "Class levels" },
            { num: "5",   label: "Role dashboards" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-10">
              {i > 0 && <div className="w-px h-8 bg-white/[0.08]" />}
              <div className="text-center">
                <div className="font-serif text-3xl text-[#f0eeff]">{stat.num}</div>
                <div className="text-xs text-[#5F5E5A] mt-0.5 font-light">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="flex flex-wrap gap-3 justify-center mt-11 animate-fade-up [animation-delay:500ms]">
          {[
            { icon: "🧠", color: "bg-[rgba(83,74,183,0.2)] text-[#AFA9EC]", title: "AI generation", sub: "Bloom's taxonomy aligned" },
            { icon: "📊", color: "bg-[rgba(29,158,117,0.2)] text-[#5DCAA5]", title: "Deep analytics", sub: "Subject-wise mastery trends" },
            { icon: "🔐", color: "bg-[rgba(216,90,48,0.15)] text-[#F0997B]", title: "Secure auth", sub: "JWT with role-based access" },
          ].map((card) => (
            <div
              key={card.title}
              className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base ${card.color}`}>
                {card.icon}
              </div>
              <div>
                <div className="text-[13px] text-[#D3D1C7] font-medium">{card.title}</div>
                <div className="text-xs text-[#888780]">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}