import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

const directors = [
  {
    name: "Director Name",
    position: "President Director",
    image: "/images/about/board-of-directors/CEO-Headshot-Examples-1.webp",
  },
  {
    name: "Director Name",
    position: "Director",
    image: "/images/about/board-of-directors/corporate-headshots-nyc-38.jpg",
  },
  {
    name: "Director Name",
    position: "Manager",
    image: "/images/about/board-of-directors/dave.webp",
  },
];

export default function BoardOfDirectorsPage() {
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
                    Board of Directors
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
        <section className="px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-[#FE0000]" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                  Leadership
                </p>
              </div>

              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
                Board of Directors
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#666666] sm:text-base">
                Meet the leadership team responsible for guiding PT
                Batulicin Bumi Bersujud in pursuing responsible operations,
                sustainable resource management, and long-term value
                creation.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            DIRECTORS
        ===================================================== */}
        <section className="px-6 pb-20 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {directors.map((director) => (
                <article
                  key={director.image}
                  className="group overflow-hidden border border-[#e5e5e5] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Photo */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#f7f7f7]">
                    <Image
                      src={director.image}
                      alt={director.name}
                      fill
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {/* Bottom Gradient */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Red Hover Accent */}
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#FE0000] transition-all duration-300 group-hover:w-full" />
                  </div>

                  {/* Information */}
                  <div className="p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                      {director.position}
                    </p>

                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#171717]">
                      {director.name}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CLOSING STATEMENT
        ===================================================== */}
        <section className="border-t border-[#eeeeee] bg-[#fafafa] px-6 py-14 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                  Responsible Leadership
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#666666]">
                  Strong leadership supports responsible decision-making,
                  operational excellence, and sustainable growth.
                </p>
              </div>

              <Link
                href="/about/profile"
                className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
              >
                <span>Company Profile</span>

                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/20 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FE0000] group-hover:bg-[#FE0000] group-hover:text-white"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}