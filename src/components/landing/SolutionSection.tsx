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
    <section id="ominaisuudet" className="py-20 lg:py-32 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Työmaa-Luotsi: Mestarin digitaalinen oikea käsi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Älä kirjoita. Puhu. Anna tekoälyn hoitaa loput.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-6 lg:p-8 hover-lift group"
            >
              {/* Badge */}
              <span className="inline-block px-3 py-1.5 bg-primary/20 text-primary text-sm font-medium rounded-full mb-6">
                {feature.badge}
              </span>
              
              {/* Content */}
              <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {feature.description}
              </p>
              
              {/* Benefits */}
              <ul className="space-y-3">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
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
