const values = [
  {
    title: "Responsibility",
    description:
      "Taking responsibility for our operations, resources, environment, and relationships with stakeholders.",
  },
  {
    title: "Sustainability",
    description:
      "Considering long-term environmental and social sustainability in the way we manage forest resources.",
  },
  {
    title: "Integrity",
    description:
      "Maintaining integrity, professionalism, and responsible conduct in our activities.",
  },
];

export default function VisionMissionValues() {
  return (
    <section className="bg-white px-6 pb-20 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Vision */}
        <div className="border-t border-[#dddddd]">
          <div className="grid lg:grid-cols-[160px_1fr]">
            <div className="relative">
              <div className="inline-flex bg-[#FE0000] px-7 py-4">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                  Vision
                </span>
              </div>
            </div>

            <div className="px-0 py-8 lg:px-10">
              <p className="max-w-3xl text-sm leading-7 text-[#666666]">
                To be developed based on the official vision statement of
                PT Batulicin Bumi Bersujud.
              </p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="border-t border-[#dddddd]">
          <div className="grid lg:grid-cols-[160px_1fr]">
            <div>
              <div className="inline-flex bg-[#FE0000] px-7 py-4">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                  Mission
                </span>
              </div>
            </div>

            <div className="px-0 py-8 lg:px-10">
              <p className="max-w-3xl text-sm leading-7 text-[#666666]">
                To manage forest resources responsibly while supporting
                sustainable development, environmental stewardship, and
                positive value creation for surrounding communities.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="border-t border-[#dddddd]">
          <div className="grid lg:grid-cols-[160px_1fr]">
            <div>
              <div className="inline-flex bg-[#FE0000] px-7 py-4">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                  Values
                </span>
              </div>
            </div>

            <div className="grid gap-8 px-0 py-8 sm:grid-cols-3 lg:px-10">
              {values.map((value) => (
                <div key={value.title}>
                  <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#171717]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#777777]">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Policy */}
        <div className="border-t border-[#dddddd]">
          <div className="grid lg:grid-cols-[160px_1fr]">
            <div>
              <div className="inline-flex bg-[#FE0000] px-7 py-4">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                  Policy
                </span>
              </div>
            </div>

            <div className="grid gap-5 px-0 py-8 sm:grid-cols-3 lg:px-10">
              <div>
                <p className="text-sm font-medium text-[#FE0000]">
                  Sustainable Forestry
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-[#FE0000]">
                  Environmental Responsibility
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-[#FE0000]">
                  Community Engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}