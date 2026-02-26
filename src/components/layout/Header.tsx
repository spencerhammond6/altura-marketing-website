"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";

const navLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Me" },
];

const serviceLinks = [
  { href: "/services/creative-strategy", label: "Creative Strategy" },
  { href: "/services/paid-media", label: "Paid Media" },
  { href: "/services/organic-social", label: "Organic Social" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-200 ${
        isScrolled
          ? "bg-white shadow-sm"
          : "bg-transparent"
      }`}
    >
      <Container className="h-full">
        <nav className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-xl font-bold tracking-tight text-[#1a1a1a] transition-transform duration-200 group-hover:scale-105">
              ALTURA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-[#2d2d2d] hover:text-[#1a1a1a] transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="relative flex items-center gap-1 text-sm font-medium text-[#2d2d2d] hover:text-[#1a1a1a] transition-colors py-1 group">
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
              </button>

              <div
                className={`absolute top-full left-0 pt-2 transition-all duration-200 ${
                  isServicesOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-lg shadow-lg py-2 min-w-[200px] border border-[#e8e8e6]">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="relative block px-4 py-2 text-sm text-[#2d2d2d] hover:text-[#1a1a1a] transition-all duration-200 hover:pl-6 hover:bg-[#f7f7f5]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Button size="sm" className="btn-lift">Let&apos;s Chat</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 transition-transform duration-200 hover:scale-110"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#1a1a1a]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1a1a1a]" />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-[#e8e8e6] transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <Container className="py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-[#2d2d2d] hover:text-[#1a1a1a] hover:translate-x-2 transition-all duration-200 py-2"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}

            <div className="py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#999999]">
                Services
              </span>
              <div className="mt-2 flex flex-col gap-2">
                {serviceLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-[#2d2d2d] hover:text-[#1a1a1a] hover:translate-x-2 transition-all duration-200 py-1 pl-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{ transitionDelay: `${(index + 3) * 50}ms` }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Button className="w-full">Let&apos;s Chat</Button>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
