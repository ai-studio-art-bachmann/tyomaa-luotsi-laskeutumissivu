import { Button } from "@/components/ui/button";
import { Check, Shield } from "lucide-react";

const plans = [
  {
    name: "Starter",
    audience: "Aloittelijoille",
    price: "99",
    period: "/kk per käyttäjä",
    features: [
      "Videokierrokset + AI-analyysi",
      "Työvoimatilaukset",
      "Hybrid-haku",
      "50 videota/kk",
      "Sähköpostituki",
    ],
    cta: "Aloita 14 päivän kokeilu",
    variant: "secondary" as const,
    popular: false,
  },
  {
    name: "Pro",
    audience: "Suosituin",
    price: "149",
    period: "/kk per käyttäjä",
    features: [
      "Kaikki Starter-ominaisuudet",
      "Rajattomat videot",
      "Prioriteettituki",
      "Integraatiot (API)",
      "Tiimi-dashboard",
      "Export PDF/Excel",
    ],
    cta: "Aloita 14 päivän kokeilu",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    audience: "Suuryrityksille",
    price: "Pyydä tarjous",
    period: "",
    features: [
      "Kaikki Pro-ominaisuudet",
      "Volyymihinnoittelu",
      "Räätälöidyt integraatiot",
      "Dedicated Account Manager",
      "SLA-sopimus",
      "On-premise vaihtoehto",
    ],
    cta: "Ota yhteyttä",
    variant: "secondary" as const,
    popular: false,
  },
];

export const PricingSection = () => {
  return (
    <section id="hinnoittelu" className="py-12 lg:py-20 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Valitse sinulle sopiva paketti
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Aloita ilmaisella 14 päivän kokeilujaksolla. Ei luottokorttia tarvita.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card p-5 lg:p-6 relative hover-lift ${
                plan.popular ? "border-primary glow-primary-sm" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    Suosituin
                  </span>
                </div>
              )}
              
              {/* Header */}
              <div className="text-center mb-4">
                <p className="text-xs text-muted-foreground mb-1">{plan.audience}</p>
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  {plan.price.includes("Pyydä") ? (
                    <span className="text-2xl lg:text-3xl font-bold gradient-text-green">
                      {plan.price}
                    </span>
                  ) : (
                    <>
                      <span className="text-3xl lg:text-4xl font-bold gradient-text-green">
                        {plan.price}€
                      </span>
                      <span className="text-xs text-muted-foreground">{plan.period}</span>
                    </>
                  )}
                </div>
              </div>
              
              {/* Features */}
              <ul className="space-y-2 mb-5">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* CTA */}
              <a href="https://tyomaa-pilotti-next-mvp-1.netlify.app/" target="_blank" rel="noopener noreferrer">
                <Button variant={plan.variant} size="default" className="w-full">
                  {plan.cta}
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Money back guarantee */}
        <div className="mt-8 lg:mt-12 text-center">
          <div className="inline-flex items-center gap-3 glass-card px-5 py-4 rounded-xl">
            <Shield className="w-8 h-8 text-secondary flex-shrink-0" />
            <div className="text-left">
              <h4 className="text-sm font-bold text-foreground">30 päivän rahat takaisin -takuu</h4>
              <p className="text-xs text-muted-foreground">
                Jos et ole täysin tyytyväinen, palautamme rahasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
