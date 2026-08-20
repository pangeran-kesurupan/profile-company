import Link from "next/link";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Forest", href: "/forest" },
      { label: "Operations", href: "/operations" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Sustainability",
    links: [
      { label: "Sustainability", href: "/sustainability" },
      { label: "Community", href: "/community" },
      { label: "Environment", href: "/sustainability#environment" },
      { label: "Biodiversity", href: "/sustainability#biodiversity" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "News", href: "/news" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white text-[#171717]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Company Information */}
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="PT Batulicin Bumi Bersujud"
            >
              {/* Temporary Logo */}
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FE0000] bg-white text-xs font-bold text-[#FE0000] transition duration-300 group-hover:bg-[#FE0000] group-hover:text-white">
                BBB
              </div>

              <div>
                <p className="text-sm font-bold tracking-wide text-[#171717] transition-colors duration-300 group-hover:text-[#FE0000]">
                  BATULICIN BUMI BERSUJUD
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                  Forestry & Natural Resources
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#666666]">
              PT Batulicin Bumi Bersujud is committed to responsible
              forestry, sustainable resource management, environmental
              stewardship, and positive community development.
            </p>

            {/* Accent Line */}
            <div className="mt-7 flex items-center gap-3">
              <div className="h-1 w-10 rounded-full bg-[#FE0000]" />

              <div className="h-1 w-2 rounded-full bg-[#FE0000]/30" />

              <div className="h-1 w-2 rounded-full bg-[#FE0000]/15" />
            </div>
          </div>

          {/* Footer Navigation */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#171717]">
                {group.title}
              </h2>

              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-[#777777] transition duration-300 hover:text-[#FE0000]"
                    >
                      <span>{link.label}</span>

                      <span
                        className="translate-x-0 text-[#FE0000] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-[#eeeeee] pt-6">
          <div className="flex flex-col gap-3 text-xs text-[#999999] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} PT Batulicin Bumi Bersujud. All
              rights reserved.
            </p>

            <p className="font-medium uppercase tracking-[0.12em]">
              Forestry • Sustainability • Community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}