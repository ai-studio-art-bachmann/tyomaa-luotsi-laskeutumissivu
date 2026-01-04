import { Button } from "@/components/ui/button";
import { Menu, X, Mountain } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#ominaisuudet", label: "Ominaisuudet" },
  { href: "#hinnoittelu", label: "Hinnoittelu" },
  { href: "#kysymykset", label: "Kysymykset" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="section-container">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Mountain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Työmaa-Luotsi</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="https://tyomaa-pilotti-next-mvp-1.netlify.app/" target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="default">
                Kokeile ilmaiseksi
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-3 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-2 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="https://tyomaa-pilotti-next-mvp-1.netlify.app/" target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="default" className="w-full mt-2">
                  Kokeile ilmaiseksi
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
