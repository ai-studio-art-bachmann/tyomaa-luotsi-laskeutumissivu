import { Mountain, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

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
    { label: "Tietosuojakäytäntö", href: "/tietosuoja", isRoute: true },
    { label: "Käyttöehdot", href: "#" },
  ],
};

export const Footer = () => {
  return (
    <footer className="py-10 lg:py-12 bg-surface/50 border-t border-border/50">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Mountain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">Työmaa-Luotsi</span>
            </a>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs leading-relaxed">
              AI-pohjainen dokumentointiratkaisu suomalaisille rakennusmestarille.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-surface-elevated transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-surface-elevated transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Tuote</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Yritys</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Laki</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  {'isRoute' in link && link.isRoute ? (
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Työmaa-Luotsi. Kaikki oikeudet pidätetään.
          </p>
          <p className="text-xs text-muted-foreground">
            Tehty 🇫🇮 Suomessa
          </p>
        </div>
      </div>
    </footer>
  );
};
