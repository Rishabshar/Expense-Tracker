// components/Footer.tsx
import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "AI Generator", href: "/ai-generator", badge: "New" },
    { label: "Analytics", href: "/analytics" },
    { label: "Pricing", href: "/pricing" },
  ],
  Platform: [
    { label: "For Owners", href: "/owners" },
    { label: "For Admins", href: "/admins" },
    { label: "For Teachers", href: "/teachers" },
    { label: "For Students", href: "/students" },
    { label: "API Docs", href: "/docs" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Status", href: "/status" },
  ],
};

const socials = [
  { icon: "𝕏", href: "https://twitter.com", label: "Twitter" },
  { icon: "GH", href: "https://github.com", label: "GitHub" },
  { icon: "in", href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/[0.06] px-6 lg:px-16 pt-14 pb-8">

      {/* Newsletter bar */}
      <div className="flex flex-wrap items-center justify-between gap-5 bg-[rgba(83,74,183,0.08)] border border-[rgba(83,74,183,0.2)] rounded-2xl px-6 py-5 mb-14">
        <div>
          <p className="text-[14px] text-[#D3D1C7] font-medium mb-0.5">Stay in the loop</p>
          <p className="text-[12px] text-[#5F5E5A] font-light">Get updates on new features and platform releases.</p>
        </div>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="your@email.com"
            className="bg-white/[0.06] border border-white/10 focus:border-[rgba(83,74,183,0.5)] rounded-lg px-4 py-2 text-[13px] text-[#D3D1C7] placeholder:text-[#444441] outline-none w-48 transition-colors"
          />
          <button className="bg-[#534AB7] hover:bg-[#3C3489] text-white text-[13px] font-medium px-4 py-2 rounded-lg transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#534AB7] rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">E</span>
            </div>
            <span className="font-serif text-lg text-[#f0eeff]">EduEval</span>
          </Link>
          <p className="text-[13px] text-[#5F5E5A] leading-relaxed font-light max-w-[220px] mb-5">
            AI-powered educational management ecosystem redefining academic evaluation through intelligence and analytics.
          </p>
          <div className="flex gap-2">
            {socials.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#5F5E5A] hover:bg-[rgba(83,74,183,0.2)] hover:text-[#AFA9EC] hover:border-[rgba(83,74,183,0.3)] text-xs transition-all"
              >
                {s.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <p className="text-[11px] text-[#444441] uppercase tracking-widest font-medium mb-4">
              {title}
            </p>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-[#5F5E5A] hover:text-[#D3D1C7] font-light transition-colors inline-flex items-center gap-1.5"
                  >
                    {link.label}
                    {link.badge && (
                      <span className="text-[10px] bg-[rgba(83,74,183,0.2)] text-[#AFA9EC] px-2 py-0.5 rounded-full font-medium">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] pt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[12px] text-[#444441] font-light">
          © {new Date().getFullYear()} EduEval. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Privacy policy", "Terms of service", "Cookie settings"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[12px] text-[#444441] hover:text-[#888780] transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

    </footer>
  );
}