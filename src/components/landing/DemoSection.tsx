import { Play, Video, Bot, FileText } from "lucide-react";

export const DemoSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-surface/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Näe Työmaa-Luotsi toiminnassa
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            2 minuutin esittely, joka näyttää miten helppoa dokumentointi voi olla
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        {/* Video Player Mockup */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl overflow-hidden glow-primary-sm">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-sm text-muted-foreground">tyomaa-luotsi.fi</span>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Viimeisimmät analyysit</h3>
                <button className="px-4 py-2 bg-primary/20 text-primary text-sm font-medium rounded-lg hover:bg-primary/30 transition-colors">
                  + Uusi kierros
                </button>
              </div>
              
              {/* Video area */}
              <div className="relative bg-card rounded-xl aspect-video flex items-center justify-center group cursor-pointer overflow-hidden">
                {/* Placeholder content */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface to-card" />
                
                {/* Play button */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                  <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground ml-1" />
                </div>
                
                {/* Video list items */}
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <div className="glass-card px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-surface rounded-lg" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Kalasatama-kohde</p>
                        <p className="text-xs text-destructive">Kriittisiä havaintoja</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Tänään</span>
                  </div>
                  <div className="glass-card px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-surface rounded-lg" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Espoon Elementtitehdas</p>
                        <p className="text-xs text-primary">Valmis</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Tänään</span>
                  </div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-4 flex items-center gap-4">
                <Play className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1 h-1 bg-border rounded-full">
                  <div className="w-0 h-full bg-primary rounded-full" />
                </div>
                <span className="text-sm text-muted-foreground">0:00 / 2:00</span>
              </div>
            </div>
          </div>
          
          {/* Hint */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            💡 Vinkki: Videon voi katsoa myös koko näytössä
          </p>
        </div>

        {/* Feature steps */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { icon: Video, title: "Tallenna", description: "Kuvaa kierros ja puhu havainnot" },
            { icon: Bot, title: "Analysoi", description: "AI tunnistaa riskit ja puutteet" },
            { icon: FileText, title: "Raportoi", description: "Saat valmiin raportin minuuteissa" },
          ].map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
