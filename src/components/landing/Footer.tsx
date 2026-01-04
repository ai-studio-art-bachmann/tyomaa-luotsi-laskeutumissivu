import { Mountain, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Ominaisuudet", href: "#ominaisuudet" },
    { label: "Hinnoittelu", href: "#hinnoittelu" },
    { label: "Integraatiot", href: "#" },
    { label: "Päivitykset", href: "#" },
  ],
  company: [
    { label: "Tietoa meistä", href: "#" },
    { label: "Yhteystiedot", href: "#" },
    { label: "Ura", href: "#" },
    { label: "Blogi", href: "#" },
  ],
  legal: [
    { label: "Tietosuojakäytäntö", href: "#" },
    { label: "Käyttöehdot", href: "#" },
    { label: "Evästekäytäntö", href: "#" },
  ],
};

export const Footer = () => {
  return (
    <footer className="py-16 bg-surface/50 border-t border-border/50">
      <div className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Mountain className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Työmaa-Luotsi</span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              AI-pohjainen dokumentointiratkaisu suomalaisille rakennusmestarille. Säästä aikaa, paranna laatua.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-surface-elevated transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-surface-elevated transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Tuote</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Yritys</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Laki</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Työmaa-Luotsi. Kaikki oikeudet pidätetään.
          </p>
          <p className="text-sm text-muted-foreground">
            Tehty 🇫🇮 Suomessa
          </p>
        </div>
      </div>
    </footer>
  );
};
