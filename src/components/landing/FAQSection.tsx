import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Miten Työmaa-Luotsi toimii käytännössä?",
    answer: "Lataat sovelluksen puhelimeesi, kirjaudut sisään ja aloitat kuvaamaan työmaakierrosta. Puhut havainnot ääneen ja tekoäly analysoi videon ja äänen automaattisesti. Saat valmiin raportin 1-2 minuutissa.",
  },
  {
    question: "Toimiiko palvelu ilman internetyhteyttä?",
    answer: "Kyllä! Työmaa-Luotsi on PWA-sovellus, joka toimii myös offline-tilassa. Voit kuvata ja tallentaa kierroksia ilman nettiyhteyttä. Videot analysoidaan automaattisesti kun palaat verkkoon.",
  },
  {
    question: "Kuinka hyvin AI ymmärtää suomea?",
    answer: "Työmaa-Luotsi on kehitetty suomalaisille rakennusmestarille ja ymmärtää suomea natiivisti. Järjestelmä on koulutettu rakennusalan terminologialla ja murteilla.",
  },
  {
    question: "Onko tietoni turvassa?",
    answer: "Kaikki data tallennetaan EU:n sisällä sijaitseviin palvelimiin ja olemme täysin GDPR-yhteensopivia. Käytämme salattuja yhteyksiä ja säännöllisiä tietoturva-auditointeja.",
  },
  {
    question: "Voinko integroida Työmaa-Luotsin muihin järjestelmiin?",
    answer: "Pro- ja Enterprise-paketit sisältävät API-pääsyn, jolla voit integroida palvelun olemassa oleviin järjestelmiisi kuten ERP, projektinhallinta tai dokumenttienhallintajärjestelmiin.",
  },
  {
    question: "Mitä tapahtuu kokeilujakson jälkeen?",
    answer: "14 päivän ilmaisen kokeilujakson jälkeen voit valita sinulle sopivan maksupaketin. Jos et jatka, tilisi muuttuu rajoitetuksi mutta et menetä talletettuja raportteja.",
  },
  {
    question: "Kuinka nopeasti saan tukea ongelmatilanteissa?",
    answer: "Starter-käyttäjät saavat vastauksen sähköpostitse 24 tunnin sisällä. Pro-käyttäjille tarjoamme prioriteettitukea chatin kautta. Enterprise-asiakkaat saavat oman Account Managerin.",
  },
];

export const FAQSection = () => {
  return (
    <section id="kysymykset" className="py-12 lg:py-20">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Usein kysytyt kysymykset
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Etkö löytänyt vastausta? Ota yhteyttä ja autamme mielellämme.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card px-4 lg:px-5 rounded-lg border-none"
              >
                <AccordionTrigger className="text-left text-sm lg:text-base text-foreground font-semibold hover:text-primary hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
