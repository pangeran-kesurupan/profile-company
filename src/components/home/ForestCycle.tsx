const forestStages = [
  {
    number: "01",
    title: "Nursery",
    description:
      "Preparing healthy and suitable seedlings as the foundation of responsible forest development.",
  },
  {
    number: "02",
    title: "Planting",
    description:
      "Establishing new forest areas through planned and responsible planting practices.",
  },
  {
    number: "03",
    title: "Growing",
    description:
      "Supporting forest growth through appropriate silvicultural practices and continuous care.",
  },
  {
    number: "04",
    title: "Monitoring",
    description:
      "Monitoring forest conditions, growth, and operational activities to support effective management.",
  },
  {
    number: "05",
    title: "Harvesting",
    description:
      "Conducting harvesting activities as part of a planned and responsible forest management cycle.",
  },
  {
    number: "06",
    title: "Replanting",
    description:
      "Continuing the forest cycle through replanting and long-term forest regeneration.",
  },
];

export default function ForestCycle() {
  return (
    <section className="bg-[#FFF5F5] px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#FE0000]" />

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                Our Forest
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
              Growing forests through
              <span className="block text-[#FE0000]">
                a continuous cycle.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#666666] lg:justify-self-end">
            Responsible forestry is a continuous process. From preparing
            seedlings to regenerating forest areas, every stage contributes
            to the long-term sustainability of the forest cycle.
          </p>
        </div>

        {/* Forest Cycle */}
        <div className="relative mt-16">
          {/* Desktop Connecting Line */}
          <div
            className="absolute left-0 right-0 top-[34px] hidden h-px bg-[#FE0000]/20 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {forestStages.map((stage) => (
              <article
                key={stage.number}
                className="group relative"
              >
                {/* Number */}
                <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[#FE0000]/25 bg-white text-sm font-semibold text-[#FE0000] shadow-sm transition duration-300 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white">
                  {stage.number}
                </div>

                {/* Card */}
                <div className="mt-6 rounded-2xl border border-[#eadfe1] bg-white p-6 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#FE0000]/20 group-hover:shadow-xl group-hover:shadow-[#FE0000]/5">
                  <h3 className="text-lg font-semibold text-[#171717]">
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#777777]">
                    {stage.description}
                  </p>

                  <div className="mt-6 h-1 w-7 rounded-full bg-[#FE0000] transition-all duration-300 group-hover:w-12" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#eadfe1] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
            From seedling to forest regeneration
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