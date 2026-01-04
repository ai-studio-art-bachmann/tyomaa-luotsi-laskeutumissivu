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
    <section className="py-8 lg:py-16 relative">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Tunnetko tämän arjen?
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Rakennusmestareiden arki on täynnä turhaa työtä, joka vie aikaa olennaisesta.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="glass-card p-5 lg:p-6 hover-lift group"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center mb-4 group-hover:bg-destructive/30 transition-colors">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistic - centered between sections */}
        <div className="mt-12 lg:mt-16 mb-4 lg:mb-8 text-center">
          <div className="inline-block glass-card px-6 py-4 rounded-xl">
            <div className="text-3xl lg:text-4xl font-bold gradient-text-green mb-1">
              21 mrd €
            </div>
            <p className="text-sm text-muted-foreground">
              Suomen rakennusmarkkina — valtava potentiaali tehostamiselle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
