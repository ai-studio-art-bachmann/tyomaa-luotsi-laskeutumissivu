import { Button } from "@/components/ui/button";
import { Presentation, Calendar, Check, Star, Play } from "lucide-react";
import { useBookingModal } from "@/contexts/BookingModalContext";
import { useSlideshow } from "@/contexts/SlideshowContext";

export const HeroSection = () => {
  const { openModal } = useBookingModal();
  const { openSlideshow } = useSlideshow();

  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex items-center pt-20 lg:pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/60 backdrop-blur-sm border border-border/50 text-xs sm:text-sm">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-muted-foreground">
                Suomalainen AI-ratkaisu | MVP | 100/100 Stakeholder-arvio
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.35] text-foreground">
                Työmaakierrokset ja työvoimapyynnöt valmiina —{" "}
                <span className="gradient-text-green">ilman kirjoittamista</span>
              </h1>
              
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Säästä 90% ajasta dokumentoinnissa. Työmaa-Luotsi muuttaa videosi ja puheesi rakenteisiksi raporteiksi ja työvoimatilauksiksi.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="group" onClick={openSlideshow}>
                <Presentation className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Näe toiminnassa
              </Button>
              <Button variant="hero-outline" size="lg" onClick={openModal}>
                <Calendar className="w-5 h-5" />
                Varaa esittely
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" />
                GDPR-yhteensopiva
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" />
                Suomen kieli natiivisti
              </div>
            </div>
          </div>

          {/* Right Content - App Mockup */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Phone mockup */}
              <div className="glass-card p-6 rounded-3xl glow-primary-sm">
                <div className="bg-surface rounded-2xl p-4 space-y-4">
                  {/* Status bar */}
                  <div className="flex justify-between items-center text-xs text-muted-foreground px-2">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                    </div>
                  </div>
                  
                  {/* Main content */}
                  <div className="bg-card rounded-xl p-6 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-primary fill-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Tallenna kierros</h3>
                      <p className="text-sm text-primary mt-1">Paina aloittaaksesi</p>
                    </div>
                  </div>
                  
                  {/* Stats cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-card rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                          <span className="text-xs">🤖</span>
                        </div>
                        <span className="text-sm font-medium text-foreground">AI-analyysi</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Valmis 1-2 min</p>
                    </div>
                    <div className="bg-card rounded-lg p-4">
                      <div className="text-2xl font-bold text-primary">90%</div>
                      <p className="text-xs text-muted-foreground">Ajansäästö</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating card */}
              <div className="absolute -left-8 -bottom-4 glass-card p-4 rounded-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-surface rounded-lg" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Kalasatama-kohde</p>
                    <p className="text-xs text-primary">Kriittisiä havaintoja</p>
                  </div>
                  <span className="text-xs text-muted-foreground ml-4">Tänään</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
