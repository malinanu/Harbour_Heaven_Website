"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone, ArrowRight } from "lucide-react";
import { HarbourLogo } from "./HarbourLogo";
import { HarbourIcon } from "./HarbourIcon";
import { HARBOUR_DATA } from "@/data/harbourData";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownRef = useRef<HTMLDivElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinkClass = (href: string) =>
    `px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
      pathname === href
        ? "bg-[#0284C7]/10 text-[#0284C7]"
        : "text-[#0F172A] hover:text-[#0284C7] hover:bg-[#0284C7]/5"
    }`;

  return (
    <header
      className={`sticky top-0 z-[100] w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 shadow-lg shadow-[#061A36]/[0.06]"
          : "border-slate-200/70 bg-white/80"
      }`}
      style={{
        backdropFilter: "saturate(150%) blur(16px)",
        WebkitBackdropFilter: "saturate(150%) blur(16px)",
      }}
    >
      <div className="mx-auto flex h-[69px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0" aria-label="HARBOUR HEAVEN Home">
          <HarbourLogo variant="dark" compact />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          {/* Categories Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                pathname.startsWith("/categories")
                  ? "bg-[#0284C7]/10 text-[#0284C7]"
                  : "text-[#0F172A] hover:text-[#0284C7] hover:bg-[#0284C7]/5"
              }`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="animate-dropdown-reveal absolute left-0 top-full mt-2 w-[360px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10">
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  6 Core Supply Categories
                </div>
                <div className="mt-1 flex flex-col gap-1">
                  {HARBOUR_DATA.categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${encodeURIComponent(cat.slug)}`}
                      className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7]">
                        <HarbourIcon name={cat.icon} className="w-4 h-4" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold text-[#061A36]">
                          {cat.name}
                        </span>
                        <span className="text-xs text-slate-500">{cat.skuCount}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-2 border-t border-slate-100 pt-2">
                  <Link
                    href="/categories"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-[#0284C7] hover:bg-[#0284C7]/5"
                  >
                    <span>Browse Full Product Showcase</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/about" className={navLinkClass("/about")}>
            About
          </Link>
          <Link href="/our-story" className={navLinkClass("/our-story")}>
            Our Story
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={HARBOUR_DATA.business.phoneHref}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-[#061A36] hover:text-[#0284C7] transition-colors font-mono-tech"
          >
            <Phone className="w-4 h-4 text-[#0284C7]" />
            <span>{HARBOUR_DATA.business.phone}</span>
          </a>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#0284C7] pl-5 pr-2 py-2 text-sm font-semibold text-white shadow-sm shadow-[#0284C7]/25 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0369A1] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>Request a Quote</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:scale-105">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Morph */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="relative inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#061A36] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
        >
          <span className="sr-only">Menu</span>
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded-full bg-[#061A36] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileOpen ? "top-1.5 rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-[#061A36] transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded-full bg-[#061A36] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileOpen ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-dropdown-reveal lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-5 py-5 shadow-xl">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            <Link
              href="/"
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#061A36] hover:bg-slate-50"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#061A36] hover:bg-slate-50"
            >
              Categories &amp; Products
            </Link>
            <div className="ml-4 flex flex-col gap-1 border-l-2 border-slate-100 pl-3 pb-1">
              {HARBOUR_DATA.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${encodeURIComponent(cat.slug)}`}
                  className="py-1.5 text-sm text-slate-600 hover:text-[#0284C7]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
            <Link
              href="/about"
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#061A36] hover:bg-slate-50"
            >
              About Us
            </Link>
            <Link
              href="/our-story"
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#061A36] hover:bg-slate-50"
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#061A36] hover:bg-slate-50"
            >
              Contact
            </Link>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={HARBOUR_DATA.business.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-[#061A36] font-mono-tech"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" />
              <span>{HARBOUR_DATA.business.phone}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
