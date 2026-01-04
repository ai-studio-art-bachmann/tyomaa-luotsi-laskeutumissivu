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
    <section id="hinnoittelu" className="py-20 lg:py-32 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Valitse sinulle sopiva paketti
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aloita ilmaisella 14 päivän kokeilujaksolla. Ei luottokorttia tarvita.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card p-6 lg:p-8 relative hover-lift ${
                plan.popular ? "border-primary glow-primary-sm" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    Suosituin
                  </span>
                </div>
              )}
              
              {/* Header */}
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground mb-2">{plan.audience}</p>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  {plan.price.includes("Pyydä") ? (
                    <span className="text-3xl lg:text-4xl font-bold gradient-text-green">
                      {plan.price}
                    </span>
                  ) : (
                    <>
                      <span className="text-4xl lg:text-5xl font-bold gradient-text-green">
                        {plan.price} EUR
                      </span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </>
                  )}
                </div>
              </div>
              
              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* CTA */}
              <Button variant={plan.variant} size="lg" className="w-full">
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Money back guarantee */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 glass-card px-8 py-6 rounded-2xl">
            <Shield className="w-10 h-10 text-secondary" />
            <div className="text-left">
              <h4 className="text-lg font-bold text-foreground">30 päivän rahat takaisin -takuu</h4>
              <p className="text-sm text-muted-foreground">
                Jos et ole täysin tyytyväinen, palautamme rahasi. Ei kysymyksiä.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
