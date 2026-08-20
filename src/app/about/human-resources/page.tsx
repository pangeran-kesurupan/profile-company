import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

const hrPrograms = [
  {
    number: "01",
    title: "Recruitment",
    description:
      "We seek capable and responsible people who share our commitment to responsible forestry, operational excellence, and sustainable resource management.",
    image: "/images/about/human-resources/tes.jpg",
    imageAlt: "Human resources recruitment",
  },
  {
    number: "02",
    title: "People Development",
    description:
      "New employees are introduced to our company values, organizational culture, operational standards, and the principles that guide responsible forestry practices.",
    image: "/images/about/human-resources/kemenhut.webp",
    imageAlt: "People development and learning",
  },
  {
    number: "03",
    title: "Training & Competency",
    description:
      "Continuous learning helps our people strengthen their technical capabilities, professional skills, and ability to respond to operational challenges.",
    image: "/images/about/human-resources/wejangan.jpg",
    imageAlt: "Employee training and development",
  },
  {
    number: "04",
    title: "Career Growth",
    description:
      "We encourage professional growth through performance, responsibility, continuous improvement, and opportunities to develop within the organization.",
    image: "/images/about/human-resources/tes1.jpeg",
    imageAlt: "Career development",
  },
];

export default function HumanResourcesPage() {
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
                    Human Resources
                  </h1>
                </div>
              </div>
            </div>

            {/* Breadcrumb */}
            <div className="flex items-center justify-end border-b border-[#e5e5e5] py-4">
              <p className="text-xs uppercase tracking-[0.15em] text-[#999999]">
                <Link
                  href="/"
                  className="transition hover:text-[#FE0000]"
                >
                  Home
                </Link>

                <span className="mx-3 text-[#FE0000]">/</span>

                <span>About Us</span>

                <span className="mx-3 text-[#FE0000]">/</span>

                <span className="text-[#171717]">
                  Board of Directors
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ===================================================== */}
        <section className="px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-24">
              <div>
                <div className="flex items-center gap-4">
                  <div className="h-px w-10 bg-[#FE0000]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                    Our People
                  </p>
                </div>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                  Growing people.
                  <span className="block text-[#FE0000]">
                    Growing responsibly.
                  </span>
                </h2>
              </div>

              <div>
                <p className="max-w-2xl text-sm leading-8 text-[#666666] sm:text-base">
                  Our people are an important part of building a responsible
                  and sustainable forestry organization. We believe that
                  strong performance begins with capable people, continuous
                  learning, and a culture built on integrity and respect.
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-[#666666] sm:text-base">
                  Through recruitment, development, training, and career
                  opportunities, we aim to create an environment where
                  employees can contribute, learn, and grow together.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FEATURE IMAGE
        ===================================================== */}
        <section className="px-6 pb-16 sm:pb-20 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-[28px] bg-[#f5f5f5]">
              <div className="relative aspect-[21/8]">
                <Image
                  src="/images/about/human-resources/new.jpg"
                  alt="Batulicin Bumi Bersujud people"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />

                <div className="absolute inset-0 flex items-center px-8 sm:px-12 lg:px-16">
                  <div className="max-w-xl text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80">
                      People & Culture
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                      People who grow with the forest.
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
                      Developing a capable workforce that understands its
                      responsibilities and contributes to the long-term
                      success of the company.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            HR PROGRAMS
        ===================================================== */}
        <section className="px-6 pb-20 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Heading */}
            <div className="mb-12 flex flex-col gap-5 border-b border-[#e8e8e8] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                  People Development
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                  Building capability for the future.
                </h2>
              </div>

              <p className="max-w-xs text-sm leading-6 text-[#999999] sm:text-right">
                Recruitment, learning, development, and career growth are
                part of our people strategy.
              </p>
            </div>

            {/* Programs */}
            <div className="grid gap-8 md:grid-cols-2">
              {hrPrograms.map((program) => (
                <article
                  key={program.number}
                  className="group overflow-hidden rounded-2xl border border-[#eeeeee] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#f5f5f5]">
                    <Image
                      src={program.image}
                      alt={program.imageAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Number */}
                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FE0000] bg-white text-[10px] font-bold text-[#FE0000] shadow-sm">
                      {program.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                      Human Resources
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717]">
                      {program.title}
                    </h3>
                    <div className="mt-5 h-px w-10 bg-[#FE0000] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-5 text-sm leading-7 text-[#666666]">
                      {program.description}
                    </p>
                  </div>
                </article>
              ))}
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

                <Link
                  href="/about/plantation-forest"
                  className="text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
                >
                  Plantation Forest →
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