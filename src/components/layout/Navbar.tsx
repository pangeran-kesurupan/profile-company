"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    dropdown: [
      {
        label: "Profile",
        href: "/about/profile",
      },
      {
        label: "Board of Directors",
        href: "/about/board-of-directors",
      },
      {
        label: "Plantation Forest",
        href: "/about/plantation-forest",
      },
      {
        label: "Human Resources",
        href: "/about/human-resources",
      },
      {
        label: "Health & Safety",
        href: "/about/health-safety",
      },
      {
        label: "Infrastructure",
        href: "/about/infrastructure",
      },
      {
        label: "Procurement",
        href: "/about/procurement",
      },
    ],
  },
  {
    label: "Our Forest",
    href: "/forest",
  },
  {
    label: "Operations",
    href: "/operations",
  },
  {
    label: "Sustainability",
    href: "/sustainability",
  },
  {
    label: "Community",
    href: "/community",
  },
  {
    label: "News & Events",
    href: "/news",
  },
  {
    label: "Careers",
    href: "/careers",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  /*
   * Detect scroll position
   */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /*
   * Active route
   */
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  /*
   * About Us aktif ketika berada
   * di salah satu halaman /about/*
   */
  const aboutActive = pathname.startsWith("/about");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#eeeeee] bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-[#eeeeee]/70 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* =========================================================
            LOGO
        ========================================================= */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="PT Batulicin Bumi Bersujud"
        >
          {/* Logo Circle */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#FE0000] bg-white text-xs font-bold text-[#FE0000] transition duration-300 group-hover:bg-[#FE0000] group-hover:text-white">
            BBB
          </div>

          {/* Company Name */}
          <div className="hidden sm:block">
            <p className="text-sm font-bold tracking-wide text-[#171717] transition-colors duration-300 group-hover:text-[#FE0000]">
              BATULICIN BUMI BERSUJUD
            </p>

            <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-[#888888]">
              Forestry & Natural Resources
            </p>
          </div>
        </Link>

        {/* =========================================================
            DESKTOP NAVIGATION
        ========================================================= */}
        <div className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => {
            /*
             * HOME / OTHER NORMAL LINK
             */
            if (!item.dropdown) {
              const active = isActive(item.href!);

              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                    active
                      ? "text-[#FE0000]"
                      : "text-[#444444] hover:text-[#FE0000]"
                  }`}
                >
                  {item.label}

                  {/* Active / Hover Line */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#FE0000] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            }

            /*
             * ABOUT US DROPDOWN
             */
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setAboutOpen(true)}
                onMouseLeave={() => setAboutOpen(false)}
              >
                {/* About Us Button */}
                <button
                  type="button"
                  onClick={() => setAboutOpen((previous) => !previous)}
                  aria-expanded={aboutOpen}
                  aria-haspopup="true"
                  className={`group relative flex items-center gap-1 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    aboutActive
                      ? "text-[#FE0000]"
                      : "text-[#444444] hover:text-[#FE0000]"
                  }`}
                >
                  <span>About Us</span>

                  {/* Arrow */}
                  <span
                    className={`text-[9px] transition-transform duration-300 ${
                      aboutOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>

                  {/* Active Line */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#FE0000] transition-all duration-300 ${
                      aboutActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>

                {/* =================================================
                    DESKTOP DROPDOWN
                ================================================= */}
                {aboutOpen && (
                  <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3">
                    <div className="overflow-hidden rounded-xl border border-[#eeeeee] bg-white shadow-xl shadow-black/10">
                      {item.dropdown.map((subItem) => {
                        const subActive = isActive(subItem.href);

                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => setAboutOpen(false)}
                            aria-current={subActive ? "page" : undefined}
                            className={`group flex items-center justify-between border-b border-[#eeeeee] px-5 py-3.5 text-sm transition last:border-b-0 ${
                              subActive
                                ? "bg-[#FFF5F5] font-medium text-[#FE0000]"
                                : "text-[#555555] hover:bg-[#FFF5F5] hover:text-[#FE0000]"
                            }`}
                          >
                            <span>{subItem.label}</span>

                            <span
                              className={`text-xs transition-transform duration-300 ${
                                subActive
                                  ? "translate-x-1 text-[#FE0000]"
                                  : "text-[#cccccc] group-hover:translate-x-1 group-hover:text-[#FE0000]"
                              }`}
                            >
                              →
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =========================================================
            MOBILE MENU BUTTON
        ========================================================= */}
        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition duration-300 xl:hidden ${
            mobileOpen
              ? "border-[#FE0000] bg-[#FE0000] text-white"
              : "border-[#dddddd] bg-white text-[#171717] hover:border-[#FE0000] hover:text-[#FE0000]"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span className="text-xl leading-none">
            {mobileOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* ===========================================================
          MOBILE NAVIGATION
      =========================================================== */}
      {mobileOpen && (
        <div className="border-t border-[#eeeeee] bg-white px-6 py-5 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1">
            {navigation.map((item) => {
              /*
               * NORMAL MOBILE LINK
               */
              if (!item.dropdown) {
                const active = isActive(item.href!);

                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-[#FFF5F5] text-[#FE0000]"
                        : "text-[#333333] hover:bg-[#FFF5F5] hover:text-[#FE0000]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              /*
               * ABOUT US MOBILE
               */
              return (
                <div key={item.label}>
                  <div className="flex items-center">
                    {/* About Us */}
                    <button
                      type="button"
                      onClick={() =>
                        setAboutOpen((previous) => !previous)
                      }
                      aria-expanded={aboutOpen}
                      className={`flex flex-1 items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        aboutActive
                          ? "bg-[#FFF5F5] text-[#FE0000]"
                          : "text-[#333333] hover:bg-[#FFF5F5] hover:text-[#FE0000]"
                      }`}
                    >
                      <span>About Us</span>

                      <span
                        className={`text-[10px] transition-transform duration-300 ${
                          aboutOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▾
                      </span>
                    </button>
                  </div>

                  {/* Mobile Submenu */}
                  {aboutOpen && (
                    <div className="ml-4 mt-1 border-l-2 border-[#FE0000]/20 pl-3">
                      {item.dropdown.map((subItem) => {
                        const subActive = isActive(subItem.href);

                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => {
                              setMobileOpen(false);
                              setAboutOpen(false);
                            }}
                            aria-current={
                              subActive ? "page" : undefined
                            }
                            className={`block rounded-lg px-4 py-2.5 text-sm transition ${
                              subActive
                                ? "bg-[#FFF5F5] font-medium text-[#FE0000]"
                                : "text-[#666666] hover:bg-[#FFF5F5] hover:text-[#FE0000]"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}