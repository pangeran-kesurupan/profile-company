export default function AboutHero() {
  return (
    <section className="bg-[#f7f7f7] px-6 pb-0 pt-32 lg:px-8 lg:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden bg-[#FE0000]">
          {/* Decorative Circle */}
          <div
            className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[32px] border-white/10"
            aria-hidden="true"
          />

          <div
            className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full border-[24px] border-white/5"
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
                Profile
              </h1>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center justify-end border-b border-[#e5e5e5] py-4">
          <p className="text-xs uppercase tracking-[0.15em] text-[#999999]">
            Home
            <span className="mx-3 text-[#FE0000]">/</span>
            About Us
            <span className="mx-3 text-[#FE0000]">/</span>
            <span className="text-[#171717]">Profile</span>
          </p>
        </div>
      </div>
    </section>
  );
}