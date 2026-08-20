import Link from "next/link";

const newsItems = [
  {
    date: "—",
    category: "Company News",
    title: "Latest company activities and developments",
  },
  {
    date: "—",
    category: "Sustainability",
    title: "Our approach to responsible forestry and sustainability",
  },
  {
    date: "—",
    category: "Community",
    title: "Growing together with surrounding communities",
  },
];

export default function LatestNews() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-6 border-t border-[#eeeeee] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#FE0000]" />

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                Latest News
              </p>
            </div>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl">
              Latest updates.
            </h2>
          </div>

          <Link
            href="/news"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
          >
            <span>View All News</span>

            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/20 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>

        {/* News List */}
        <div className="mt-12 divide-y divide-[#eeeeee] border-y border-[#eeeeee]">
          {newsItems.map((item) => (
            <Link
              key={item.title}
              href="/news"
              className="group grid gap-6 py-7 transition duration-300 hover:bg-[#FFF5F5] sm:grid-cols-[180px_1fr_auto] sm:items-center sm:px-6"
            >
              {/* Date */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FE0000]">
                  {item.category}
                </p>

                <p className="mt-2 text-xs text-[#999999]">
                  {item.date}
                </p>
              </div>

              {/* Title */}
              <div>
                <h3 className="max-w-3xl text-xl font-medium leading-snug text-[#171717] transition-colors duration-300 group-hover:text-[#FE0000] sm:text-2xl">
                  {item.title}
                </h3>
              </div>

              {/* Arrow */}
              <div
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 text-[#171717] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white sm:flex"
                aria-hidden="true"
              >
                →
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-8 flex items-center gap-4">
          <div className="h-px w-10 bg-[#FE0000]" />

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
            Forestry • Sustainability • Community
          </p>
        </div>
      </div>
    </section>
  );
}