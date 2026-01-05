import { useState, useEffect, useCallback } from 'react';
import { useSlideshow } from '@/contexts/SlideshowContext';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  FileText, 
  Camera, 
  Mic, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  Users, 
  Server, 
  Star,
  ArrowRight,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Slide {
  id: number;
  type: 'problem' | 'solution' | 'feature' | 'benefit' | 'social' | 'pricing' | 'cta';
  title: string;
  content: React.ReactNode;
}

const slides: Slide[] = [
  {
    id: 1,
    type: 'problem',
    title: 'Tunnetko tämän arjen?',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="relative w-full max-w-md aspect-video bg-surface rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl">😓</div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
            <p className="text-xl md:text-2xl font-semibold text-foreground leading-relaxed">
              "Työpäivä on ohi, mutta sinun on vielä istuttava{" "}
              <span className="text-destructive">3 tuntia</span> kirjoittamassa kierrosraporttia."
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    type: 'problem',
    title: '3-4 tuntia paperitöitä päivässä',
    content: (
      <div className="space-y-6">
        <div className="grid gap-4">
          {[
            { icon: FileText, text: 'Muistiinpanojen kirjoittaminen käsin' },
            { icon: Camera, text: 'Kuvien etsiminen satojen tiedostojen joukosta' },
            { icon: Clock, text: 'Raporttien kokoaminen eri järjestelmistä' },
            { icon: AlertTriangle, text: 'Havaintojen priorisoiminen manuaalisesti' }
          ].map((item, i) => (
            <div 
              key={i}
              className="flex items-center gap-4 p-4 bg-surface/50 rounded-xl border border-border/50"
            >
              <div className="w-12 h-12 bg-destructive/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-destructive" />
              </div>
              <p className="text-lg text-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center pt-4">
          <p className="text-2xl font-bold text-destructive">= Menetetty aika perheen kanssa</p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    type: 'solution',
    title: 'Työmaa-Luotsi muuttaa kaiken',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center">
          <Sparkles className="w-16 h-16 text-primary" />
        </div>
        <div className="text-center space-y-4 max-w-lg">
          <h3 className="text-3xl font-bold gradient-text-green">
            Mestarin digitaalinen oikea käsi
          </h3>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Kuvaa kierros videolle ja puhu havainnot ääneen.{" "}
            <span className="text-primary font-semibold">AI hoitaa loput.</span>
          </p>
        </div>
      </div>
    )
  },
  {
    id: 4,
    type: 'feature',
    title: 'Vaihe 1: Avaa sovellus',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="relative">
          <div className="w-64 h-[420px] bg-surface rounded-[40px] border-4 border-border p-3">
            <div className="w-full h-full bg-card rounded-[32px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Play className="w-10 h-10 text-primary fill-primary" />
                </div>
                <p className="text-lg font-semibold text-foreground">Aloita kierros</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary rounded-full text-sm font-semibold text-primary-foreground">
            1
          </div>
        </div>
        <p className="text-xl text-muted-foreground">Avaa Työmaa-Luotsi ja paina "Aloita kierros"</p>
      </div>
    )
  },
  {
    id: 5,
    type: 'feature',
    title: 'Vaihe 2: Puhu ja kuvaa',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="relative">
          <div className="w-64 h-[420px] bg-surface rounded-[40px] border-4 border-border p-3">
            <div className="w-full h-full bg-card rounded-[32px] flex flex-col items-center justify-center space-y-6 p-4">
              <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-8 h-8 bg-destructive rounded-full" />
              </div>
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-primary" />
                <span className="text-sm text-primary">Tallennetaan...</span>
              </div>
              <div className="w-full p-3 bg-surface rounded-lg">
                <p className="text-xs text-muted-foreground italic">
                  "Kolmannessa kerroksessa havaittu kosteusjälkiä ikkunan ympärillä..."
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary rounded-full text-sm font-semibold text-primary-foreground">
            2
          </div>
        </div>
        <p className="text-xl text-muted-foreground text-center">
          Puhu havainnot samalla kun kuvaat — ei kirjoittamista!
        </p>
      </div>
    )
  },
  {
    id: 6,
    type: 'feature',
    title: 'Vaihe 3: AI analysoi kaiken',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="relative">
          <div className="w-64 h-[420px] bg-surface rounded-[40px] border-4 border-border p-3">
            <div className="w-full h-full bg-card rounded-[32px] flex flex-col items-center justify-center space-y-4 p-4">
              <Sparkles className="w-12 h-12 text-primary animate-pulse" />
              <p className="text-sm font-semibold text-foreground">AI analysoi...</p>
              <div className="w-full space-y-2">
                {['Video', 'Puhe', 'Havainnot'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{item} käsitelty</span>
                  </div>
                ))}
              </div>
              <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-3/4 animate-pulse" />
              </div>
            </div>
          </div>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary rounded-full text-sm font-semibold text-primary-foreground">
            3
          </div>
        </div>
        <p className="text-xl text-muted-foreground">Valmis 1-2 minuutissa!</p>
      </div>
    )
  },
  {
    id: 7,
    type: 'benefit',
    title: 'Tulos: Jäsennelty raportti',
    content: (
      <div className="space-y-4">
        <div className="bg-surface rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-foreground">Kalasatama-kohde</h4>
            <span className="text-sm text-muted-foreground">Tänään 14:32</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-destructive/10 rounded-lg border-l-4 border-destructive">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Kriittinen: Kosteusjälkiä 3. krs</p>
                <p className="text-sm text-muted-foreground">Ikkunan tiiviste vuotaa, vaatii välitöntä toimenpidettä</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-500/10 rounded-lg border-l-4 border-yellow-500">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Huomio: Sähköasennus kesken</p>
                <p className="text-sm text-muted-foreground">Keittiön pistorasiat asentamatta</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-primary/10 rounded-lg border-l-4 border-primary">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">OK: Lattialämmitys testattu</p>
                <p className="text-sm text-muted-foreground">Kaikki piirit toimivat oikein</p>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center text-muted-foreground">
          Automaattisesti priorisoitu ja värikoodattu
        </p>
      </div>
    )
  },
  {
    id: 8,
    type: 'benefit',
    title: 'Kriittiset havainnot korostettuina',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="bg-destructive/10 border-2 border-destructive rounded-2xl p-8 max-w-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-destructive rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-destructive-foreground" />
            </div>
            <div>
              <p className="text-sm text-destructive font-semibold uppercase tracking-wide">Kriittinen havainto</p>
              <p className="text-xl font-bold text-foreground">Kosteusvaurio havaittu</p>
            </div>
          </div>
          <div className="space-y-3 text-muted-foreground">
            <p><strong className="text-foreground">Sijainti:</strong> 3. kerros, asunto B42</p>
            <p><strong className="text-foreground">Kuvaus:</strong> Ikkunan tiivisteen vuoto aiheuttanut kosteutta seinärakenteisiin</p>
            <p><strong className="text-foreground">Toimenpide:</strong> Välitön korjaus, tiiviste vaihdettava</p>
            <p><strong className="text-foreground">Vastuuhenkilö:</strong> Ikkunaurakoitsija</p>
          </div>
        </div>
        <p className="text-lg text-muted-foreground">
          Ei enää unohtuneita havaintoja!
        </p>
      </div>
    )
  },
  {
    id: 9,
    type: 'benefit',
    title: 'Säästä aikaa joka päivä',
    content: (
      <div className="space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-destructive/10 rounded-2xl p-6 border border-destructive/20">
            <p className="text-sm text-destructive font-semibold mb-4 uppercase">Ennen</p>
            <div className="flex items-center gap-4">
              <Clock className="w-12 h-12 text-destructive" />
              <div>
                <p className="text-4xl font-bold text-foreground">3-4h</p>
                <p className="text-muted-foreground">päivässä raportteihin</p>
              </div>
            </div>
          </div>
          <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
            <p className="text-sm text-primary font-semibold mb-4 uppercase">Jälkeen</p>
            <div className="flex items-center gap-4">
              <Clock className="w-12 h-12 text-primary" />
              <div>
                <p className="text-4xl font-bold text-foreground">15-20min</p>
                <p className="text-muted-foreground">sama työ tehty</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center bg-surface rounded-2xl p-6">
          <p className="text-3xl font-bold gradient-text-green mb-2">= 90% ajansäästö</p>
          <p className="text-lg text-muted-foreground">Enemmän aikaa oikeaan työhön ja perheelle</p>
        </div>
      </div>
    )
  },
  {
    id: 10,
    type: 'benefit',
    title: 'Parempaa laatua, vähemmän virheitä',
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: Shield, value: '40%', label: 'Vähemmän laatuvirheitä', color: 'text-primary' },
            { icon: AlertTriangle, value: '60%', label: 'Nopeampi reagointi', color: 'text-yellow-500' },
            { icon: TrendingUp, value: '25%', label: 'Parempi aikataulu', color: 'text-blue-500' }
          ].map((item, i) => (
            <div key={i} className="bg-surface rounded-xl p-6 text-center border border-border/50">
              <item.icon className={`w-10 h-10 mx-auto mb-3 ${item.color}`} />
              <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-surface/50 rounded-xl p-6 text-center">
          <p className="text-lg text-foreground">
            Kaikki havainnot dokumentoitu — <span className="text-primary font-semibold">mitään ei unohdu</span>
          </p>
        </div>
      </div>
    )
  },
  {
    id: 11,
    type: 'feature',
    title: 'Bonus: Työvoimatilaukset',
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="bg-surface rounded-xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-primary" />
              <p className="font-semibold text-foreground">Työvoimapyyntö</p>
            </div>
            <div className="space-y-3 text-sm">
              <p><strong className="text-foreground">Kohde:</strong> Kalasatama B-talo</p>
              <p><strong className="text-foreground">Tarve:</strong> 2 sähköasentajaa</p>
              <p><strong className="text-foreground">Aika:</strong> Ma-Ke, 3 päivää</p>
              <p><strong className="text-foreground">Tehtävä:</strong> Pistorasioiden asennus</p>
            </div>
          </div>
          <div className="text-center space-y-4">
            <Sparkles className="w-12 h-12 text-primary mx-auto" />
            <p className="text-lg text-muted-foreground">
              Puhu työvoimatarve ääneen — AI luo valmiin tilauksen vuokrafirmalle
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 12,
    type: 'feature',
    title: 'Teknologia',
    content: (
      <div className="space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['OpenAI', 'Whisper', 'GPT-4', 'Suomi'].map((tech, i) => (
            <div key={i} className="bg-surface rounded-xl p-6 text-center border border-border/50">
              <Server className="w-8 h-8 mx-auto mb-3 text-primary" />
              <p className="font-semibold text-foreground">{tech}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-full">
            <CheckCircle className="w-5 h-5 text-primary" />
            <span className="text-foreground">100% suomenkielinen</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-full">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-foreground">GDPR-yhteensopiva</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-full">
            <Server className="w-5 h-5 text-primary" />
            <span className="text-foreground">EU-palvelimet</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 13,
    type: 'social',
    title: 'Mitä käyttäjät sanovat',
    content: (
      <div className="space-y-6">
        {[
          {
            name: 'Mikko V.',
            role: 'Työnjohtaja, Rakennusliike Oy',
            text: 'Työmaa-Luotsi on muuttanut täysin tapani dokumentoida. Ennen käytin 3 tuntia päivässä, nyt 20 minuuttia.',
            rating: 5
          },
          {
            name: 'Sanna K.',
            role: 'Projektipäällikkö, Saneeraus Ab',
            text: 'Vihdoin työkalu joka ymmärtää rakennusalan termit suomeksi. Suosittelen lämpimästi!',
            rating: 5
          }
        ].map((testimonial, i) => (
          <div key={i} className="bg-surface rounded-xl p-6 border border-border/50">
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, j) => (
                <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <p className="text-lg text-foreground mb-4 italic">"{testimonial.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-primary">{testimonial.name[0]}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 14,
    type: 'pricing',
    title: 'Hinnoittelu',
    content: (
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-2xl p-6 border border-border">
          <h4 className="text-xl font-bold text-foreground mb-2">Starter</h4>
          <p className="text-muted-foreground mb-4">Pienille tiimeille</p>
          <div className="mb-6">
            <span className="text-4xl font-bold text-foreground">199€</span>
            <span className="text-muted-foreground">/kk</span>
          </div>
          <ul className="space-y-3 mb-6">
            {['5 käyttäjää', '50 raporttia/kk', 'Sähköpostituki', 'Perusanalytiikka'].map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-primary/10 rounded-2xl p-6 border-2 border-primary relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary rounded-full text-xs font-semibold text-primary-foreground">
            Suosituin
          </div>
          <h4 className="text-xl font-bold text-foreground mb-2">Pro</h4>
          <p className="text-muted-foreground mb-4">Kasvavalle yritykselle</p>
          <div className="mb-6">
            <span className="text-4xl font-bold text-foreground">399€</span>
            <span className="text-muted-foreground">/kk</span>
          </div>
          <ul className="space-y-3 mb-6">
            {['Rajaton käyttäjämäärä', 'Rajattomat raportit', 'Prioriteettituki', 'Edistynyt analytiikka', 'Työvoimatilaukset'].map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 15,
    type: 'cta',
    title: 'Aloita tänään',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8">
        <div className="text-center space-y-4">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Aloita ilmainen 14 päivän kokeilu
          </h3>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">
            Kokeile riskittömästi ja katso miten paljon aikaa säästät
          </p>
        </div>
        <a 
          href="https://tyomaa-pilotti-next-mvp-1.netlify.app/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <Button size="lg" className="text-lg px-8 py-6">
            Kokeile ilmaiseksi
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </a>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            Ei luottokorttia
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            Täysi toiminnallisuus
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-primary" />
            Peru milloin vain
          </div>
        </div>
      </div>
    )
  }
];

export const SlideshowModal = () => {
  const { isOpen, closeSlideshow } = useSlideshow();
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeSlideshow();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeSlideshow, nextSlide, prevSlide]);

  useEffect(() => {
    if (isOpen) {
      setCurrentSlide(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
        onClick={closeSlideshow}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl mx-4 max-h-[90vh] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-surface/50">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-semibold text-foreground">Työmaa-Luotsi Demo</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {currentSlide + 1} / {slides.length}
            </span>
            <button
              onClick={closeSlideshow}
              className="p-2 rounded-lg hover:bg-surface transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        </div>

        {/* Slide Content */}
        <div className="p-6 md:p-8 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
            {slides[currentSlide].title}
          </h2>
          <div className="min-h-[300px]">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-4 border-t border-border bg-surface/50">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Edellinen
          </Button>

          {/* Progress dots */}
          <div className="hidden md:flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentSlide 
                    ? 'bg-primary w-6' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={currentSlide === slides.length - 1 ? closeSlideshow : nextSlide}
            className="gap-2"
          >
            {currentSlide === slides.length - 1 ? 'Sulje' : 'Seuraava'}
            {currentSlide !== slides.length - 1 && <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
};
