import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

const forestActivities = [
  {
    number: "01",
    title: "Forest Planning",
    description:
      "Responsible forest management begins with careful planning. Forest areas, operational activities, and resource utilization are considered through a structured and long-term approach.",
    image:
      "/images/about/plantation-forest-operation/forest_planning.jpg",
    imageAlt: "Forest planning and management",
  },
  {
    number: "02",
    title: "Forest Establishment",
    description:
      "Forest establishment focuses on developing productive forest areas while considering environmental conditions and the long-term sustainability of forest resources.",
    image:
      "/images/about/plantation-forest-operation/forest_establishment.webp",
    imageAlt: "Plantation forest",
  },
  {
    number: "03",
    title: "Forest Management",
    description:
      "Forest management activities are carried out to maintain forest productivity, support responsible resource utilization, and continuously improve operational practices.",
    image:
      "/images/about/plantation-forest-operation/forest_management.jpg",
    imageAlt: "Forest management",
  },
  {
    number: "04",
    title: "Forest Protection",
    description:
      "Forest protection is an important part of responsible forestry. Activities focus on maintaining forest conditions and reducing potential environmental and operational risks.",
    image:
      "/images/about/plantation-forest-operation/forest_protection.jpeg",
    imageAlt: "Forest protection",
  },
];

export default function PlantationForestPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* =====================================================
            PAGE HEADER
        ===================================================== */}
        <section className="bg-[#f7f7f7] px-6 pb-0 pt-32 lg:px-8 lg:pt-36">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden bg-[#FE0000]">
              {/* Decorative Circle */}
              <div
                className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[32px] border-white/10"
                aria-hidden="true"
              />

              <div
                className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full border-[24px] border-white/5"
                aria-hidden="true"
              />

              <div className="relative flex min-h-[180px] items-center px-8 py-10 sm:px-12 lg:px-16">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-10 bg-white/60" />

                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                      Company
                    </p>
                  </div>

                  <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Plantation Forest
                  </h1>
                </div>
              </div>
            </div>

            {/* Breadcrumb */}
            <div className="flex items-center justify-end py-5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#999999]">
                <Link
                  href="/"
                  className="transition hover:text-[#FE0000]"
                >
                  Home
                </Link>

                <span className="mx-3 text-[#FE0000]">/</span>

                <Link
                  href="/about/profile"
                  className="transition hover:text-[#FE0000]"
                >
                  About Us
                </Link>

                <span className="mx-3 text-[#FE0000]">/</span>

                <span className="text-[#171717]">
                  Plantation Forest
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ===================================================== */}
        <section className="px-6 py-14 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
              <div>
                <div className="flex items-center gap-4">
                  <div className="h-px w-10 bg-[#FE0000]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                    Our Forest
                  </p>
                </div>

                <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl">
                  Growing responsibly.
                  <span className="block text-[#FE0000]">
                    Managing for the future.
                  </span>
                </h2>
              </div>

              <p className="max-w-2xl text-sm leading-7 text-[#666666] sm:text-base">
                Plantation forestry requires a balance between productive
                forest management, responsible resource utilization,
                environmental stewardship, and long-term sustainability.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            FOREST ACTIVITIES
        ===================================================== */}
        <section className="px-6 pb-20 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-12 flex items-end justify-between gap-8 border-b border-[#e8e8e8] pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                  Our Approach
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                  Plantation forest activities
                </h2>
              </div>

              <p className="hidden text-right text-xs uppercase tracking-[0.2em] text-[#aaaaaa] md:block">
                Responsible
                <br />
                Forestry
              </p>
            </div>

            {/* Activity List */}
            <div className="space-y-16 md:space-y-24">
              {forestActivities.map((activity, index) => {
                const isEven = index % 2 === 1;

                return (
                  <article
                    key={activity.number}
                    className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14"
                  >
                    {/* =================================================
                        IMAGE
                    ================================================= */}
                    <div
                      className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#f5f5f5] ${
                        isEven ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <Image
                        src={activity.image}
                        alt={activity.imageAlt}
                        fill
                        className="object-cover transition duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                      {/* Image Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                      {/* Number */}
                      <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FE0000] bg-white text-[10px] font-bold text-[#FE0000] shadow-sm">
                        {activity.number}
                      </div>
                    </div>

                    {/* =================================================
                        CONTENT
                    ================================================= */}
                    <div
                      className={`flex flex-col justify-center ${
                        isEven
                          ? "md:order-1 md:pl-16"
                          : "md:order-2 md:pr-16"
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                        Plantation Forest
                      </p>

                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                        {activity.title}
                      </h3>

                      <div className="mt-5 h-px w-12 bg-[#FE0000]" />

                      <p className="mt-5 text-sm leading-7 text-[#666666]">
                        {activity.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            NAVIGATION
        ===================================================== */}
        <section className="px-6 py-14 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 border-t border-[#e5e5e5] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                  Explore More
                </p>

                <p className="mt-2 text-sm text-[#777777]">
                  Learn more about our company and activities.
                </p>
              </div>

              <div className="flex flex-wrap gap-5">
                <Link
                  href="/about/profile"
                  className="text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
                >
                  Company Profile →
                </Link>

                <Link
                  href="/about/board-of-directors"
                  className="text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
                >
                  Board of Directors →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}