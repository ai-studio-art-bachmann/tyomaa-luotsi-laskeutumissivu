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
    <section className="py-12 lg:py-20 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Näin helppoa se on
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            3 askelta parempaan arkeen työmaalla
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6 relative">
          {/* Connection lines (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary via-primary to-primary/50" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="glass-card p-5 lg:p-6 text-center hover-lift h-full">
                {/* Step number */}
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center mx-auto mb-4 relative z-10">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Arrow (mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center py-2">
                  <ArrowRight className="w-5 h-5 text-primary rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
