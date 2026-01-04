import { Clock, FileWarning, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Paperitöitä 3-4 tuntia päivässä",
    description: "Rakennusmestarit käyttävät merkittävän osan työpäivästään manuaaliseen dokumentointiin sen sijaan, että olisivat työmaalla.",
  },
  {
    icon: FileWarning,
    title: "Dokumentit hukkuvat ja unohtuvat",
    description: "Kriittiset havainnot eivät siirry raportteihin. Turvallisuusriskit jäävät kirjaamatta kiireen keskellä.",
  },
  {
    icon: Users,
    title: "Työvoimatilaukset menevät väärin",
    description: "Suulliset tilaukset tulkitaan väärin. Väärä määrä työntekijöitä saapuu vääränä päivänä.",
  },
];

export const ProblemSection = () => {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tunnetko tämän arjen?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rakennusmestareiden arki on täynnä turhaa työtä, joka vie aikaa olennaisesta.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="glass-card p-6 lg:p-8 hover-lift group"
            >
              <div className="w-14 h-14 rounded-xl bg-destructive/20 flex items-center justify-center mb-6 group-hover:bg-destructive/30 transition-colors">
                <problem.icon className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistic */}
        <div className="mt-16 text-center">
          <div className="inline-block glass-card px-8 py-6 rounded-2xl">
            <div className="text-4xl lg:text-5xl font-bold gradient-text-green mb-2">
              48 mrd €
            </div>
            <p className="text-muted-foreground">
              Suomen rakennusmarkkina — valtava potentiaali tehostamiselle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
