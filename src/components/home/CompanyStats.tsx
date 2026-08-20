const statistics = [
  {
    number: "—",
    label: "Plantation Area",
    description: "Managed forestry area",
  },
  {
    number: "—",
    label: "Operational Sites",
    description: "Operational locations",
  },
  {
    number: "—",
    label: "Years of Experience",
    description: "Experience in responsible forestry",
  },
  {
    number: "—",
    label: "Trees Planted",
    description: "Supporting sustainable forests",
  },
];

export default function CompanyStats() {
  return (
    <section className="bg-white px-6 py-24 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#FE0000]" />

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                Company at a Glance
              </p>
            </div>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl">
              Our business at a glance.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#666666] lg:text-right">
            A snapshot of PT Batulicin Bumi Bersujud and our commitment to
            responsible forestry, sustainable resource management, and
            long-term value creation.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-14 grid overflow-hidden rounded-3xl border border-[#eeeeee] sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((statistic, index) => (
            <div
              key={statistic.label}
              className={`group relative bg-white p-8 transition duration-300 hover:bg-[#FFF5F5] sm:p-10 ${
                index !== 0 ? "border-t border-[#eeeeee] sm:border-l lg:border-t-0" : ""
              }`}
            >
              {/* Number */}
              <div className="flex items-start justify-between">
                <p className="text-5xl font-semibold tracking-tight text-[#171717] sm:text-6xl">
                  {statistic.number}
                </p>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FE0000]/20 text-sm text-[#FE0000] transition duration-300 group-hover:bg-[#FE0000] group-hover:text-white">
                  +
                </span>
              </div>

              {/* Label */}
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-[#171717]">
                {statistic.label}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-[#777777]">
                {statistic.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-8 h-1 w-8 rounded-full bg-[#FE0000] transition-all duration-300 group-hover:w-16" />
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
            Responsible growth. Sustainable future.
          </p>

          <div className="h-px flex-1 bg-[#eeeeee] sm:ml-6" />
        </div>
      </div>
    </section>
  );
}