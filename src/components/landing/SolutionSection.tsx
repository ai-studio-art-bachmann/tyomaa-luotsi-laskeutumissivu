import { Video, Mic, Search, Check } from "lucide-react";

const features = [
  {
    badge: "🎥 Ominaisuus 1",
    icon: Video,
    title: "Kuvaa kierros videolle ja kerro havainnot ääneen",
    description: "Ei muistiinpanoja, ei kirjoittamista. Kierrä työmaata puhelimella kädessä ja puhu havainnot mikrofoniin. Tekoäly kuuntelee ja ymmärtää.",
    benefits: [
      "Toimii suomeksi natiivisti",
      "Offline-tuki (PWA)",
      "Hands-free äänikomennot",
    ],
  },
  {
    badge: "🤖 Ominaisuus 2",
    icon: Mic,
    title: "AI luo strukturoidun raportin automaattisesti",
    description: "Gemini 1.5 Flash analysoi videon ja äänen. Saat valmiin raportin turvallisuusriskeineen, laatupoikkeamineen ja suosituksineen minuuteissa.",
    benefits: [
      "Turvallisuusriskit tunnistetaan automaattisesti",
      "Laatupoikkeamat listataan selkeästi",
      "Toimenpidesuositukset valmiina",
    ],
  },
  {
    badge: "👷 Ominaisuus 3",
    icon: Mic,
    title: "Tilaa työvoimaa puhumalla",
    description: "Kerro videoon työvoimatarve: '3 betonoijaa huomenna klo 7'. AI generoi selkeän tilauksen ja lähettää sen suoraan vuokrafirmalle.",
    benefits: [
      "Ei väärinkäsityksiä",
      "Automaattinen vahvistus",
      "Tilaushistoria tallennetaan",
    ],
  },
  {
    badge: "🔍 Ominaisuus 4",
    icon: Search,
    title: "Hae tietoja aiemmista raporteista",
    description: "Hybrid Search -teknologia mahdollistaa kysymysten esittämisen suomeksi: 'Mitkä olivat kriittiset havainnot Espoon kohteessa?'",
    benefits: [
      "Luonnollinen kieli suomeksi",
      "Nopeat vastaukset",
      "Kattava hakuhistoria",
    ],
  },
];

export const SolutionSection = () => {
  return (
    <section id="ominaisuudet" className="py-8 lg:py-12 relative -mt-8 lg:-mt-12">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Työmaa-Luotsi: Mestarin digitaalinen oikea käsi
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Älä kirjoita. Puhu. Anna tekoälyn hoitaa loput.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-5 lg:p-6 hover-lift group"
            >
              {/* Badge */}
              <span className="inline-block px-2.5 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full mb-4">
                {feature.badge}
              </span>
              
              {/* Content */}
              <h3 className="text-lg lg:text-xl font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {feature.description}
              </p>
              
              {/* Benefits */}
              <ul className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
