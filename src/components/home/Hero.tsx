import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Soft red glow */}
        <div className="absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#FE0000]/5 blur-3xl" />

        {/* Subtle white-to-red gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_55%,#fff7f7_100%)]" />

        {/* Decorative red circle */}
        <div className="absolute -right-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border-[90px] border-[#FE0000]/5" />

        {/* Small decorative circle */}
        <div className="absolute right-[18%] top-[20%] h-4 w-4 rounded-full bg-[#FE0000]" />

        <div className="absolute right-[12%] bottom-[25%] h-2 w-2 rounded-full bg-[#FE0000]/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 lg:px-8">
        <div className="max-w-4xl">
          {/* Company Label */}
          <div className="mb-7 flex items-center gap-4">
            <div className="h-px w-12 bg-[#FE0000]" />

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#FE0000]">
              PT Batulicin Bumi Bersujud
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#171717] sm:text-6xl lg:text-8xl">
            Growing Forests.
            <span className="block text-[#FE0000]">
              Creating a Sustainable Future.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#666666] sm:text-lg">
            Building responsible forestry practices through sustainable
            forest management, operational excellence, environmental
            stewardship, and meaningful community partnerships.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-[#FE0000] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FE0000]/15 transition duration-300 hover:bg-[#D90000] hover:shadow-xl hover:shadow-[#FE0000]/20"
            >
              Discover Our Company
            </Link>

            <Link
              href="/sustainability"
              className="inline-flex items-center justify-center rounded-full border border-[#171717]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#171717] transition duration-300 hover:border-[#FE0000] hover:bg-[#FFF5F5] hover:text-[#FE0000]"
            >
              Our Sustainability
            </Link>
          </div>

          {/* Brand Statement */}
          <div className="mt-14 flex items-center gap-4">
            <div className="h-px w-12 bg-[#FE0000]" />

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
              Forestry • Sustainability • Community
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#999999] md:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>

        <div className="h-10 w-px bg-[#FE0000]/40" />
      </div>
    </section>
  );
}