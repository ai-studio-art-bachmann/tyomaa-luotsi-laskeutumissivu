import { Play, Video, Bot, FileText } from "lucide-react";

export const DemoSection = () => {
  return (
    <section className="py-12 lg:py-20 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Näe Työmaa-Luotsi toiminnassa
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            2 minuutin esittely, joka näyttää miten helppoa dokumentointi voi olla
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Video Player Mockup */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-xl overflow-hidden glow-primary-sm">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-3 py-2 bg-surface border-b border-border/50">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-muted-foreground">tyomaa-luotsi.fi</span>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-4 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-foreground">Viimeisimmät analyysit</h3>
                <button className="px-3 py-1.5 bg-primary/20 text-primary text-xs font-medium rounded-lg hover:bg-primary/30 transition-colors">
                  + Uusi kierros
                </button>
              </div>
              
              {/* Video area */}
              <a href="https://tyomaa-pilotti-next-mvp-1.netlify.app/analyses" target="_blank" rel="noopener noreferrer" className="relative bg-card rounded-lg aspect-video flex items-center justify-center group cursor-pointer overflow-hidden block">
                {/* Placeholder content */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface to-card" />
                
                {/* Play button */}
                <div className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                  <Play className="w-6 h-6 lg:w-7 lg:h-7 text-primary-foreground fill-primary-foreground ml-0.5" />
                </div>
                
                {/* Video list items */}
                <div className="absolute bottom-3 left-3 right-3 space-y-1.5 hidden sm:block">
                  <div className="glass-card px-3 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-surface rounded-lg" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Kalasatama-kohde</p>
                        <p className="text-[10px] text-destructive">Kriittisiä havaintoja</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground">Tänään</span>
                  </div>
                  <div className="glass-card px-3 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-surface rounded-lg" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Espoon Elementtitehdas</p>
                        <p className="text-[10px] text-primary">Valmis</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground">Tänään</span>
                  </div>
                </div>
              </a>
              
              {/* Progress bar */}
              <div className="mt-3 flex items-center gap-3">
                <Play className="w-4 h-4 text-muted-foreground" />
                <div className="flex-1 h-1 bg-border rounded-full">
                  <div className="w-0 h-full bg-primary rounded-full" />
                </div>
                <span className="text-xs text-muted-foreground">0:00 / 2:00</span>
              </div>
            </div>
          </div>
          
          {/* Hint */}
          <p className="text-center text-xs text-muted-foreground mt-4">
            💡 Vinkki: Videon voi katsoa myös koko näytössä
          </p>
        </div>

        {/* Feature steps */}
        <div className="grid grid-cols-3 gap-4 lg:gap-6 mt-8 lg:mt-12">
          {[
            { icon: Video, title: "Tallenna", description: "Kuvaa kierros ja puhu havainnot" },
            { icon: Bot, title: "Analysoi", description: "AI tunnistaa riskit ja puutteet" },
            { icon: FileText, title: "Raportoi", description: "Saat valmiin raportin minuuteissa" },
          ].map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 lg:mb-3">
                <step.icon className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
              </div>
              <h3 className="text-sm lg:text-base font-bold text-foreground mb-1">{step.title}</h3>
              <p className="text-xs lg:text-sm text-muted-foreground hidden sm:block">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
