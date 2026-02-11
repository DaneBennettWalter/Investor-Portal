
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import logo from "@assets/HSM_1765152025241.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen w-full relative flex flex-col">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-background/95 backdrop-blur-sm py-2 border-primary/15 shadow-sm"
            : "bg-transparent py-6 border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group" data-testid="link-home">
              <img
                src={logo}
                alt="Homestead Crest"
                className="h-11 w-auto transition-transform group-hover:scale-[1.02]"
                data-testid="img-crest-header"
              />
              <div
                className={`flex flex-col ${
                  isScrolled ? "opacity-100" : "opacity-0 md:opacity-100"
                } transition-opacity`}
              >
                <span className="font-display text-base leading-none text-foreground" data-testid="text-brand-name">
                  Homestead
                </span>
                <span
                  className="font-heading text-[11px] tracking-[0.24em] text-primary uppercase"
                  data-testid="text-brand-subtitle"
                >
                  San Marcos
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-heading text-sm tracking-[0.18em] uppercase text-foreground/70">
            <a href="/#about" className="hover:text-foreground transition-colors" data-testid="link-nav-vision">
              Vision
            </a>
            <a href="/#housing" className="hover:text-foreground transition-colors" data-testid="link-nav-living">
              Living
            </a>
            <a href="/#location" className="hover:text-foreground transition-colors" data-testid="link-nav-land">
              The Land
            </a>
            <Link href="/investors">
              <span
                className="text-xs border border-primary/30 px-4 py-2 rounded-sm hover:bg-primary hover:text-white transition-colors cursor-pointer"
                data-testid="link-nav-investors"
              >
                Investor Portal
              </span>
            </Link>
          </nav>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <div
                className={`w-8 h-0.5 bg-current transition-transform ${
                  mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></div>
              <div
                className={`w-8 h-0.5 bg-current transition-opacity ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              ></div>
              <div
                className={`w-8 h-0.5 bg-current transition-transform ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></div>
            </div>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-primary/15 p-6 flex flex-col gap-4 shadow-xl">
            <a href="/#about" className="font-heading text-sm tracking-[0.18em] uppercase hover:text-foreground" data-testid="link-mobile-vision">
              Vision
            </a>
            <a href="/#housing" className="font-heading text-sm tracking-[0.18em] uppercase hover:text-foreground" data-testid="link-mobile-living">
              Living
            </a>
            <a href="/#location" className="font-heading text-sm tracking-[0.18em] uppercase hover:text-foreground" data-testid="link-mobile-land">
              The Land
            </a>
            <Link href="/investors">
              <span className="font-heading text-sm tracking-[0.18em] uppercase text-primary" data-testid="link-mobile-investors">
                Investor Portal
              </span>
            </Link>
          </div>
        )}
      </header>

      <main className="flex-grow pt-20">{children}</main>

      <footer className="bg-foreground text-background py-14 mt-auto border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <img
            src={logo}
            alt="Homestead Crest"
            className="h-20 w-auto mx-auto mb-6 opacity-90 grayscale brightness-200"
            data-testid="img-crest-footer"
          />
          <h2 className="font-display text-3xl mb-2 text-background" data-testid="text-footer-title">
            Homestead
          </h2>
          <p className="font-heading tracking-[0.28em] text-primary mb-8 uppercase text-xs" data-testid="text-footer-subtitle">
            San Marcos, Texas
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-8 mb-10 font-heading text-xs tracking-[0.18em] uppercase text-background/60">
            <a href="mailto:hello@homesteadsmtx.com" className="hover:text-white transition-colors" data-testid="link-footer-email">
              Email Us
            </a>
            <a href="tel:5127577934" className="hover:text-white transition-colors" data-testid="link-footer-phone">
              Call 5127577934
            </a>
            <Link href="/investors">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="link-footer-investors">
                Investor Login
              </span>
            </Link>
          </div>

          <p className="font-body text-sm text-background/40" data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Homestead San Marcos. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
