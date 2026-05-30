"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, User, Heart, ShoppingBag, X, Menu } from "lucide-react";

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Shop", href: "/shop" },
  { label: "Flea Market", href: "/flea-market" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = 0;
  const wishlistCount = 0;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      {/* Announcement Bar */}
      <div className="bg-black text-white">
        <p className="text-center py-3.5 text-52px] font-semibold tracking-[0.2em] uppercase font-[family-name:var(--font-plus-jakarta)]">
          {" "}
          —
        </p>
      </div>

      {/* Utility Bar */}
      <div
        className="hidden md:flex items-center justify-end gap-6 py-2 border-b border-gray-100"
        style={{ paddingLeft: "48px", paddingRight: "48px" }}
      >
        <Link
          href="/partner"
          className="text-[11px] text-gray-500 hover:text-black transition-colors tracking-wide font-[family-name:var(--font-inter)]"
        >
          Partner Portal
        </Link>
        <Link
          href="/about"
          className="text-[11px] text-gray-500 hover:text-black transition-colors tracking-wide font-[family-name:var(--font-inter)]"
        >
          About
        </Link>
        <Link
          href="/contact"
          className="text-[11px] text-gray-500 hover:text-black transition-colors tracking-wide font-[family-name:var(--font-inter)]"
        >
          Hubungi Kami
        </Link>
      </div>

      {/* Main Navbar */}
      <div
        className="flex items-center gap-6 py-4 border-b border-gray-200"
        style={{ paddingLeft: "48px", paddingRight: "48px" }}
      >
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/OBJE LOGO.png"
            alt="OBJE"
            width={120}
            height={36}
            className="object-contain object-left"
            priority
          />
        </Link>

        {/* Nav Links - Center */}
        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-[14px] font-bold uppercase tracking-[0.05em] text-black hover:opacity-50 transition-opacity whitespace-nowrap font-[family-name:var(--font-plus-jakarta)]"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right: Search Box + Icons */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {/* Search Box - Adidas style */}
          <div className="flex items-center gap-2 border border-gray-300 px-4 py-2.5 w-48 hover:border-black transition-colors">
            <input
              type="text"
              placeholder="Search"
              className="text-sm outline-none flex-1 bg-transparent placeholder:text-gray-400 font-[family-name:var(--font-inter)]"
            />
            <Search
              size={16}
              strokeWidth={1.75}
              className="text-gray-500 shrink-0"
            />
          </div>

          {/* Account */}
          <Link
            href="/login"
            className="p-1.5 hover:opacity-50 transition-opacity relative"
            aria-label="Account"
          >
            <User size={22} strokeWidth={1.5} />
          </Link>

          {/* Wishlist */}
          <button
            className="p-1.5 hover:opacity-50 transition-opacity relative"
            aria-label="Wishlist"
          >
            <Heart size={22} strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#00aa00] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            className="p-1.5 hover:opacity-50 transition-opacity relative"
            aria-label="Cart"
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#00aa00] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Right */}
        <div className="flex items-center gap-2 ml-auto md:hidden">
          <button
            className="p-1.5 hover:opacity-50 transition-opacity"
            aria-label="Search"
          >
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button
            className="p-1.5 hover:opacity-50 transition-opacity relative"
            aria-label="Cart"
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 hover:opacity-50 transition-opacity ml-1"
            aria-label="Menu"
          >
            {mobileOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden bg-white border-t border-gray-100 py-6 flex flex-col gap-6"
          style={{ paddingLeft: "48px", paddingRight: "48px" }}
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-base font-bold uppercase tracking-wide text-black hover:opacity-50 transition-opacity font-[family-name:var(--font-plus-jakarta)]"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <hr className="border-gray-100" />
          <Link
            href="/partner"
            className="text-sm text-gray-500 font-[family-name:var(--font-inter)]"
            onClick={() => setMobileOpen(false)}
          >
            Partner Portal
          </Link>
          <Link
            href="/contact"
            className="text-sm text-gray-500 font-[family-name:var(--font-inter)]"
            onClick={() => setMobileOpen(false)}
          >
            Hubungi Kami
          </Link>
        </div>
      )}
    </header>
  );
}
