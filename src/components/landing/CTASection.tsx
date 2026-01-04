import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Check } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Aloita tänään ja säästä tunteja joka päivä
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Liity satojen suomalaisten rakennusmestareiden joukkoon, jotka ovat jo tehostaneet työmaansa dokumentointia.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button variant="hero" size="xl" className="group">
              <Rocket className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Aloita ilmainen kokeilu
            </Button>
            <Button variant="hero-outline" size="xl">
              <Calendar className="w-5 h-5" />
              Varaa henkilökohtainen esittely
            </Button>
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              Ei luottokorttia tarvita
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              14 päivän ilmainen kokeilu
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-5 h-5 text-primary" />
              GDPR-yhteensopiva
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
