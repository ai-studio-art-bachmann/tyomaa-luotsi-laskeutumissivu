import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Työmaa-Luotsi on mullistanut tapani dokumentoida. Ennen käytin 3 tuntia päivässä paperitöihin, nyt 15 minuuttia.",
    name: "Mikko Virtanen",
    title: "Työnjohtaja",
    company: "Rakennusliike Virtanen Oy",
  },
  {
    quote: "Työvoimatilaukset eivät enää mene väärin. AI ymmärtää mitä tarvitsen ja lähettää selkeän tilauksen suoraan vuokrafirmalle.",
    name: "Antti Korhonen",
    title: "Rakennusmestari",
    company: "NCC Finland",
  },
  {
    quote: "Vihdoin ratkaisu, joka toimii suomeksi! Ei tarvitse kääntää tai selittää - puhun normaalisti ja järjestelmä ymmärtää.",
    name: "Sanna Lahtinen",
    title: "Projektipäällikkö",
    company: "YIT Suomi",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-12 lg:py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Mitä asiakkaat sanovat
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Kuuntele rakennusalan ammattilaisten kokemuksia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-card p-5 lg:p-6 hover-lift relative"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/30 mb-3" />
              
              {/* Quote text */}
              <p className="text-sm text-foreground leading-relaxed mb-4 italic">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-base font-bold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.title}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
