import Link from "next/link";
import { Twitter, Linkedin, Facebook } from "lucide-react";
import Container from "../ui/Container";

const companyLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Me" },
  { href: "/portfolio", label: "Portfolio" },
];

const blogLinks = [
  { href: "/blog/creative-strategy-tips", label: "Creative Strategy Tips" },
  { href: "/blog/paid-media-guide", label: "Paid Media Guide" },
  { href: "/blog/social-media-trends", label: "Social Media Trends" },
];

const legalLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

const socialLinks = [
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-[#f7f7f5] border-t border-[#e8e8e6]">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo Column */}
          <div>
            <Link href="/" className="inline-block group">
              <span className="text-xl font-bold tracking-tight text-[#1a1a1a] transition-transform duration-200 inline-block group-hover:scale-105">
                ALTURA
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#666666] leading-relaxed">
              Taking your business to new heights through strategic marketing.
            </p>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1a1a] mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative inline-block text-sm text-[#666666] hover:text-[#1a1a1a] transition-all duration-200 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Column */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1a1a] mb-4">
              Blog
            </h4>
            <ul className="space-y-3">
              {blogLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative inline-block text-sm text-[#666666] hover:text-[#1a1a1a] transition-all duration-200 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1 text-sm text-[#1a1a1a] font-medium group"
                >
                  See all blog posts
                  <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* About/Social Column */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1a1a] mb-4">
              About
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative inline-block text-sm text-[#666666] hover:text-[#1a1a1a] transition-all duration-200 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-[#3d3d3d]"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[#e8e8e6]">
          <p className="text-sm text-[#666666] text-center">
            Copyright &copy; {new Date().getFullYear()} Altura Marketing LLC
          </p>
        </div>
      </Container>
    </footer>
  );
}
