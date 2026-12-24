import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import monadSymbol from "@/assets/monad-symbol.png";

const navLinks = [
  { label: "The Monad Method", href: "/the-method" },
  { label: "Activations", href: "/activations" },
  { label: "About", href: "/about" },
];

interface NavigationProps {
  ctaLabel?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
}

const Navigation = ({
  ctaLabel = "Join Monad OS",
  ctaHref = "/#offer",
  ctaExternal = false,
}: NavigationProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4">
      <div className="w-full max-w-[1400px] bg-background/95 backdrop-blur-sm rounded-lg border border-border/40 shadow-[0_1px_8px_rgba(0,0,0,0.04)] px-4 sm:px-8 py-2.5 flex items-center justify-between">
        {/* Logo monad symbol */}
        <Link to="/" className="group flex-shrink-0">
          <div className="relative w-[22px] h-[22px]">
            <img
              src={monadSymbol}
              alt="Monad"
              className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 group-hover:opacity-0"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-[14px] h-[14px] rounded-full bg-mint" />
            </div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-0.5 ml-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="px-4 py-1.5 text-sm font-medium text-foreground rounded-full transition-all duration-200 hover:bg-mint hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side: CTA only */}
        <div className="hidden md:flex items-center ml-auto">
          <a
            href={ctaHref}
            {...(ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wide px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            {ctaLabel}
          </a>
        </div>

        {/* Mobile: the CTA stays in the fixed header, next to the menu */}
        <div className="md:hidden flex items-center gap-1">
          <a
            href={ctaHref}
            {...(ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="bg-accent text-accent-foreground text-[11px] font-semibold uppercase tracking-wide px-4 py-2.5 rounded-full hover:bg-accent/90 transition-colors whitespace-nowrap"
          >
            {ctaLabel}
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 bg-background rounded-lg border border-border shadow-lg p-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 text-sm font-medium text-foreground hover:bg-mint rounded-full transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
