import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="bg-white px-6 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid min-h-[420px] overflow-hidden rounded-[2rem] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Content Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#FE0000] p-8 text-white sm:p-10 lg:p-12">
            {/* Decorative Circle */}
            <div
              className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[24px] border-white/10"
              aria-hidden="true"
            />

            <div
              className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full border-[18px] border-white/10"
              aria-hidden="true"
            />

            {/* Heading */}
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-white/70" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                  About Us
                </p>
              </div>

              <h2 className="mt-8 max-w-md text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Growing responsibly.
              </h2>

              <p className="mt-2 max-w-md text-2xl font-medium leading-tight text-white/75 sm:text-3xl">
                Managing forests for the future.
              </p>
            </div>

            {/* CTA */}
            <div className="relative z-10 mt-10">
              <p className="max-w-md text-sm leading-7 text-white/75">
                PT Batulicin Bumi Bersujud is committed to responsible
                forestry, sustainable resource management, and long-term
                value creation.
              </p>

              <Link
                href="/about"
                className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-white"
              >
                <span>Discover Our Company</span>

                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#FE0000]"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Visual Panel */}
          <div className="relative min-h-[360px] overflow-hidden bg-[#F7F7F7] lg:min-h-0">
            {/* Abstract Forest Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(254,0,0,0.18),transparent_25%),linear-gradient(135deg,#f9f9f9_0%,#f3f3f3_50%,#ffeaea_100%)]" />

            {/* Large Decorative Ring */}
            <div
              className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[38px] border-[#FE0000]/10"
              aria-hidden="true"
            />

            {/* Secondary Ring */}
            <div
              className="absolute bottom-[-100px] left-[15%] h-64 w-64 rounded-full border-[28px] border-[#FE0000]/10"
              aria-hidden="true"
            />

            {/* Forest-style Abstract Shapes */}
            <div className="absolute bottom-0 left-0 right-0 h-[42%] bg-[linear-gradient(to_top,rgba(23,23,23,0.08),transparent)]" />

            <div className="absolute bottom-[15%] left-[12%] h-32 w-32 rounded-full border border-[#FE0000]/20" />

            <div className="absolute bottom-[22%] left-[32%] h-20 w-20 rounded-full border border-[#FE0000]/15" />

            <div className="absolute right-[20%] top-[32%] h-3 w-3 rounded-full bg-[#FE0000]" />

            <div className="absolute right-[30%] top-[50%] h-2 w-2 rounded-full bg-[#FE0000]/50" />

            {/* Visual Label */}
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                  Our Commitment
                </p>

                <p className="mt-2 max-w-xs text-xl font-medium leading-tight text-[#171717] sm:text-2xl">
                  Responsible forestry for a sustainable future.
                </p>
              </div>

              <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-[#171717]/10 bg-white/70 text-[#171717] backdrop-blur-sm sm:flex">
                ↗
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}