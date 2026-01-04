import { Video, Bot, FileText, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Video,
    title: "Kuvaa ja puhu",
    description: "Kierrä työmaata puhelimella ja kerro havainnot ääneen. Ei tarvitse kirjoittaa mitään.",
  },
  {
    number: "2",
    icon: Bot,
    title: "AI analysoi",
    description: "Tekoäly tunnistaa riskit, poikkeamat ja työvoimatarpeet videosta ja äänestä.",
  },
  {
    number: "3",
    icon: FileText,
    title: "Raportit valmiina",
    description: "Saat strukturoidun raportin ja työvoimatilaukset valmiina minuuteissa.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Näin helppoa se on
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            3 askelta parempaan arkeen työmaalla
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection lines (desktop) */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary via-primary to-primary/50" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="glass-card p-8 text-center hover-lift h-full">
                {/* Step number */}
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-6 relative z-10">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Arrow (mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center py-4">
                  <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
