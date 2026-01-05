import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Check } from "lucide-react";
import { useBookingModal } from "@/contexts/BookingModalContext";

export const CTASection = () => {
  const { openModal } = useBookingModal();

  return (
    <section className="py-12 lg:py-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Aloita tänään ja säästä tunteja joka päivä
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground mb-6 max-w-xl mx-auto">
            Liity satojen suomalaisten rakennusmestareiden joukkoon, jotka ovat jo tehostaneet työmaansa dokumentointia.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <a href="https://tyomaa-pilotti-next-mvp-1.netlify.app/" target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="lg" className="group">
                <Rocket className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Aloita ilmainen kokeilu
              </Button>
            </a>
            <Button variant="hero-outline" size="lg" onClick={openModal}>
              <Calendar className="w-5 h-5" />
              Varaa esittely
            </Button>
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary" />
              Ei luottokorttia
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary" />
              14 päivän kokeilu
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary" />
              GDPR-yhteensopiva
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
