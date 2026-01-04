import { Clock, TrendingUp, Shield, Zap } from "lucide-react";

const metrics = [
  {
    icon: Clock,
    value: "90%",
    label: "Ajansäästö dokumentoinnissa",
    description: "Tunnit minuuteiksi",
  },
  {
    icon: TrendingUp,
    value: "3-4h",
    label: "Säästettyä aikaa päivittäin",
    description: "Enemmän aikaa työmaalla",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Havainnot kirjataan",
    description: "Ei unohdu mitään",
  },
  {
    icon: Zap,
    value: "<2min",
    label: "Raportti valmis",
    description: "Reaaliaikainen analyysi",
  },
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 lg:py-32 relative">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tulokset puhuvat puolestaan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Konkreettiset hyödyt, joita asiakkaamme ovat saavuttaneet
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="glass-card p-6 lg:p-8 text-center hover-lift group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <metric.icon className="w-7 h-7 text-primary" />
              </div>
              
              <div className="text-4xl lg:text-5xl font-bold gradient-text-green mb-2">
                {metric.value}
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {metric.label}
              </h3>
              
              <p className="text-sm text-muted-foreground">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
