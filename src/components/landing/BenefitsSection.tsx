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
    <section className="py-12 lg:py-20 relative">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Tulokset puhuvat puolestaan
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Konkreettiset hyödyt, joita asiakkaamme ovat saavuttaneet
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="glass-card p-4 lg:p-5 text-center hover-lift group"
            >
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <metric.icon className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
              </div>
              
              <div className="text-2xl lg:text-3xl font-bold gradient-text-green mb-1">
                {metric.value}
              </div>
              
              <h3 className="text-sm lg:text-base font-semibold text-foreground mb-0.5">
                {metric.label}
              </h3>
              
              <p className="text-xs lg:text-sm text-muted-foreground">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
