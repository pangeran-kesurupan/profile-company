import Link from "next/link";

export default function OperationsPreview() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#FE0000]" />

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                Our Operations
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
              Responsible operations,
              <span className="block text-[#FE0000]">
                built for the long term.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#666666] lg:justify-self-end">
            Our operational approach connects responsible forest management,
            efficient processes, environmental considerations, and long-term
            value creation.
          </p>
        </div>

        {/* Main Visual Area */}
        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-[#eeeeee] lg:grid-cols-[1.15fr_0.85fr]">
          {/* Map / Operational Visual */}
          <div className="relative min-h-[480px] overflow-hidden bg-[#171717]">
            {/* Abstract Map Background */}
            <div className="absolute inset-0 opacity-80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(254,0,0,0.18),transparent_25%),radial-gradient(circle_at_70%_65%,rgba(255,255,255,0.06),transparent_30%)]" />

              {/* Map Lines */}
              <div className="absolute left-[8%] top-[25%] h-px w-[84%] rotate-[12deg] bg-white/10" />
              <div className="absolute left-[5%] top-[48%] h-px w-[90%] -rotate-[8deg] bg-white/10" />
              <div className="absolute left-[15%] top-[72%] h-px w-[75%] rotate-[5deg] bg-white/10" />

              <div className="absolute left-[25%] top-[8%] h-[84%] w-px rotate-[18deg] bg-white/10" />
              <div className="absolute left-[52%] top-[5%] h-[90%] w-px -rotate-[12deg] bg-white/10" />
              <div className="absolute left-[76%] top-[12%] h-[78%] w-px rotate-[8deg] bg-white/10" />

              {/* Area Shapes */}
              <div className="absolute left-[18%] top-[25%] h-44 w-64 rotate-[-8deg] rounded-[45%] border border-[#FE0000]/30 bg-[#FE0000]/5" />

              <div className="absolute right-[15%] top-[30%] h-52 w-60 rotate-[14deg] rounded-[45%] border border-white/10 bg-white/[0.03]" />

              <div className="absolute bottom-[12%] left-[38%] h-36 w-52 rotate-[5deg] rounded-[45%] border border-white/10 bg-white/[0.03]" />
            </div>

            {/* Location Points */}
            <div className="absolute left-[31%] top-[37%]">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#FE0000] shadow-lg shadow-[#FE0000]/30">
                <div className="h-2.5 w-2.5 rounded-full bg-white" />
                <div className="absolute inset-[-7px] rounded-full border border-[#FE0000]/40" />
              </div>
            </div>

            <div className="absolute right-[27%] top-[57%]">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>

            <div className="absolute left-[58%] bottom-[24%]">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>

            {/* Map Label */}
            <div className="absolute left-8 top-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                Operational Area
              </p>

              <p className="mt-2 text-sm text-white/70">
                Location overview
              </p>
            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  PT Batulicin Bumi Bersujud
                </p>

                <p className="mt-2 text-lg font-medium text-white">
                  Our operational footprint
                </p>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white sm:flex">
                ↗
              </div>
            </div>
          </div>

          {/* Information Panel */}
          <div className="flex flex-col justify-between bg-[#FFF5F5] p-8 sm:p-10 lg:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                Site Overview
              </p>

              <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl">
                Connecting people,
                <span className="block text-[#FE0000]">
                  forest, and operations.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-7 text-[#666666]">
                Our operations are designed around responsible resource
                management and careful consideration of the surrounding
                environment and communities.
              </p>
            </div>

            {/* Information Items */}
            <div className="mt-10 space-y-5">
              <div className="border-t border-[#eadfe1] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999999]">
                  Operational Area
                </p>

                <p className="mt-2 text-sm font-medium text-[#171717]">
                  Data to be updated
                </p>
              </div>

              <div className="border-t border-[#eadfe1] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999999]">
                  Site Locations
                </p>

                <p className="mt-2 text-sm font-medium text-[#171717]">
                  Data to be updated
                </p>
              </div>

              <div className="border-t border-[#eadfe1] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999999]">
                  Operational Focus
                </p>

                <p className="mt-2 text-sm font-medium text-[#171717]">
                  Responsible forest management
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Link
                href="/operations"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
              >
                <span>Explore Our Operations</span>

                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/20 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#eeeeee] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
            Operational excellence with responsibility
          </p>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FE0000]" />
            <span className="h-2 w-2 rounded-full bg-[#FE0000]/40" />
            <span className="h-2 w-2 rounded-full bg-[#FE0000]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}