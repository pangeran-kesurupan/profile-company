import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Forestry",
    description:
      "Responsible forest management built around long-term sustainability and careful resource utilization.",
    href: "/forest",
  },
  {
    number: "02",
    title: "Sustainability",
    description:
      "Integrating environmental stewardship and responsible practices into our approach to forestry.",
    href: "/sustainability",
  },
  {
    number: "03",
    title: "Community",
    description:
      "Building meaningful relationships and creating positive value for surrounding communities.",
    href: "/community",
  },
];

export default function FeatureCards() {
  return (
    <section className="relative z-20 bg-white px-6 py-0 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="-mt-8 grid overflow-hidden rounded-[1.5rem] border border-[#eeeeee] bg-white shadow-xl shadow-black/5 sm:grid-cols-3">
          {features.map((feature, index) => (
            <Link
              key={feature.number}
              href={feature.href}
              className={`group relative flex min-h-[250px] flex-col justify-between p-7 transition duration-300 hover:bg-[#FFF5F5] sm:p-8 lg:p-10 ${
                index !== 0 ? "border-t border-[#eeeeee] sm:border-l sm:border-t-0" : ""
              }`}
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#FE0000]">
                  {feature.number}
                </span>

                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 text-[#171717] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>

              {/* Content */}
              <div className="mt-10">
                <h2 className="text-2xl font-semibold tracking-tight text-[#171717] transition-colors duration-300 group-hover:text-[#FE0000]">
                  {feature.title}
                </h2>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#666666]">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className="mt-8 h-1 w-8 rounded-full bg-[#FE0000] transition-all duration-300 group-hover:w-16" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}