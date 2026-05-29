"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Technical FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant w-full transition-micro">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
        {/* Brand Logo / Link */}
        <Link href="/" className="flex items-center gap-sm group select-none cursor-pointer" onClick={handleLinkClick}>
          <img src="/logo.png" alt="SKM Technologies Logo" className="h-10 w-auto object-contain transition-micro group-hover:scale-[1.03]" />
          <span className="font-sans text-headline-md font-bold text-primary group-hover:text-primary-container transition-micro tracking-tight">
            SKM Technologies
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-lg h-full">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-body-md py-6 border-b-2 transition-micro select-none cursor-pointer flex items-center h-full ${
                  isActive
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-on-surface-variant hover:text-primary hover:border-outline-variant"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Trailing Action */}
        <div className="hidden md:flex items-center gap-md">
          <Link
            href="/contact"
            className="bg-primary-container text-on-primary font-sans text-label-md px-lg py-sm rounded hover:bg-primary transition-micro shadow-sm uppercase tracking-wider select-none"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-sm">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-on-surface-variant hover:text-primary p-xs flex items-center focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-[28px]">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 bg-background/95 backdrop-blur-md z-40 border-b border-outline-variant animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col p-margin-mobile gap-md h-full">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`font-sans text-title-lg p-md rounded border-l-4 transition-micro ${
                    isActive
                      ? "border-primary bg-surface-container text-primary font-semibold"
                      : "border-transparent text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={handleLinkClick}
              className="mt-xl bg-primary-container text-on-primary font-sans text-label-md py-md rounded hover:bg-primary transition-micro shadow-sm text-center uppercase tracking-wider"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
