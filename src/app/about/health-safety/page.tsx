import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

const safetyItems = [
  {
    number: "01",
    title: "Workplace Safety",
    description:
      "Maintaining safe working conditions through responsible procedures, awareness, and continuous attention to occupational safety.",
    image: "/images/about/health-safety/index.jpeg",
    imageAlt: "Workplace safety",
  },
  {
    number: "02",
    title: "Forest Fire Prevention",
    description:
      "Preventive measures and monitoring activities are carried out to reduce the risk of forest and land fires.",
    image:
      "/images/about/health-safety/Kebakaran Pematang Gadung_27032026_HBR_084.webp",
    imageAlt: "Forest fire prevention",
  },
  {
    number: "03",
    title: "Emergency Preparedness",
    description:
      "Preparedness and coordinated response are important parts of managing potential emergencies in operational areas.",
    image: "/images/about/health-safety/new2.jpeg",
    imageAlt: "Emergency preparedness",
  },
  {
    number: "04",
    title: "Fire Management",
    description:
      "Responsible fire management supports the protection of forest resources, employees, surrounding communities, and the environment.",
    image: "/images/about/health-safety/prescribed-fire-staff-1.jpeg",
    imageAlt: "Fire management",
  },
];

export default function HealthSafetyPage() {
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

              {/* Header Content */}
              <div className="relative flex min-h-[180px] items-center px-8 py-10 sm:px-12 lg:px-16">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-10 bg-white/60" />

                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                      Company
                    </p>
                  </div>

                  <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Health &amp; Safety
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

                <Link
                  href="/about/profile"
                  className="transition hover:text-[#FE0000]"
                >
                  About Us
                </Link>

                <span className="mx-3 text-[#FE0000]">/</span>

                <span className="text-[#171717]">
                  Health &amp; Safety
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
              {/* Heading */}
              <div>
                <div className="flex items-center gap-4">
                  <div className="h-px w-10 bg-[#FE0000]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                    Our Commitment
                  </p>
                </div>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                  Safety is part of
                  <span className="block text-[#FE0000]">
                    responsible operations.
                  </span>
                </h2>
              </div>

              {/* Description */}
              <div>
                <p className="max-w-2xl text-sm leading-8 text-[#666666] sm:text-base">
                  Health and safety are important elements of responsible
                  forestry and natural resource management. Our approach
                  emphasizes safe working practices, risk awareness,
                  prevention, and preparedness across operational activities.
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-[#666666] sm:text-base">
                  Through continuous attention to workplace conditions and
                  environmental risks, we strive to protect employees,
                  communities, forest resources, and the surrounding
                  environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SAFETY FOCUS
        ===================================================== */}
        <section className="border-t border-[#eeeeee] px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-12 flex flex-col gap-5 border-b border-[#e8e8e8] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                  Safety Focus
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                  Health &amp; safety activities
                </h2>
              </div>

              <p className="max-w-xs text-sm leading-6 text-[#999999] sm:text-right">
                Building awareness, preparedness, and responsible practices
                throughout our operational activities.
              </p>
            </div>

            {/* Safety Cards */}
            <div className="grid gap-8 md:grid-cols-2">
              {safetyItems.map((item) => (
                <article
                  key={item.number}
                  className="group overflow-hidden border border-[#eeeeee] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#f5f5f5]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Number */}
                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FE0000] bg-white text-[10px] font-bold text-[#FE0000] shadow-sm">
                      {item.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                      Health &amp; Safety
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#171717]">
                      {item.title}
                    </h3>

                    <div className="mt-5 h-px w-10 bg-[#FE0000] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-5 text-sm leading-7 text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            NAVIGATION / CTA
        ===================================================== */}
        <section className="px-6 py-14 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 border-t border-[#e5e5e5] pt-7 sm:flex-row sm:items-center sm:justify-between">
              {/* Text */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                  Explore More
                </p>

                <p className="mt-2 text-sm text-[#777777]">
                  Learn more about our company and activities.
                </p>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-5">
                <Link
                  href="/about/profile"
                  className="text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
                >
                  Company Profile →
                </Link>

                <Link
                  href="/about/human-resources"
                  className="text-sm font-semibold text-[#171717] transition hover:text-[#FE0000]"
                >
                  Human Resources →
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