import Image from "next/image";

export default function CompanyProfile() {
  return (
    <section className="bg-white px-6 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          {/* Text */}
          <div>
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#FE0000]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FE0000]">
                Company Profile
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
              PT Batulicin Bumi Bersujud
            </h2>

            <div className="mt-7 max-w-2xl space-y-5 text-sm leading-7 text-[#666666]">
              <p>
                PT Batulicin Bumi Bersujud is committed to responsible
                forestry practices and sustainable resource management.
              </p>

              <p>
                Our approach focuses on balancing operational activities,
                environmental responsibility, and long-term value creation.
              </p>

              <p>
                We aim to manage forest resources responsibly while
                maintaining meaningful relationships with surrounding
                communities and considering the long-term condition of the
                environment.
              </p>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#FFF5F5]">
              {/* Company Image */}
              <Image
                src="/images/about/korindo-hutan-tanaman-industri.jpg"
                alt="Forest plantation landscape"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />

              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Decorative Circle */}
              <div
                className="absolute -right-16 -top-16 h-52 w-52 rounded-full border-[28px] border-white/20"
                aria-hidden="true"
              />

              {/* Small Red Accent */}
              <div
                className="absolute bottom-6 left-6 h-3 w-3 rounded-full bg-[#FE0000]"
                aria-hidden="true"
              />
            </div>

            {/* Small Accent Card */}
            <div className="absolute -bottom-5 left-8 hidden bg-white px-5 py-4 shadow-lg sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FE0000]">
                Our Commitment
              </p>

              <p className="mt-1 text-sm font-semibold text-[#171717]">
                Responsible growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}