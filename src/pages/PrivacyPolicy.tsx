import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BookingModalProvider } from "@/contexts/BookingModalContext";
import { SlideshowProvider } from "@/contexts/SlideshowContext";

const PrivacyPolicy = () => {
  return (
    <BookingModalProvider>
      <SlideshowProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="pt-24 pb-16">
            <div className="section-container">
              <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  Tietosuojaseloste
                </h1>
                
                <div className="prose prose-invert max-w-none space-y-8">
                  <section>
                    <p className="text-muted-foreground leading-relaxed">
                      Päivitetty: 5.1.2025
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">1. Rekisterinpitäjä</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Työmaa-Luotsi<br />
                      Sähköposti: bachmann.art@gmail.com
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">2. Kerättävät tiedot</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Keräämme seuraavia tietoja esittelyn varauslomakkeen kautta:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                      <li>Sähköpostiosoite (pakollinen)</li>
                      <li>Yrityksen nimi (vapaaehtoinen)</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">3. Tietojen käyttötarkoitus</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Käytämme kerättyjä tietoja ainoastaan seuraaviin tarkoituksiin:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                      <li>Ilmoituksen lähettäminen, kun esittelyjen ajanvaraus aukeaa</li>
                      <li>Yhteydenotto palvelun kehittämiseen liittyen</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">4. Tietojen säilytys ja suojaus</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Tietosi säilytetään EU-alueella sijaitsevilla palvelimilla. Käytämme asianmukaisia teknisiä 
                      ja organisatorisia suojatoimenpiteitä tietojesi suojaamiseksi luvattomalta pääsyltä, 
                      muuttamiselta tai tuhoamiselta.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">5. Tietojen luovutus</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Emme myy, vuokraa tai luovuta henkilötietojasi kolmansille osapuolille markkinointitarkoituksiin. 
                      Tietoja voidaan luovuttaa vain lakisääteisten velvoitteiden täyttämiseksi.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">6. Evästeet</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Tämä sivusto ei käytä seuranta- tai analytiikkaevästeitä. Käytämme ainoastaan 
                      välttämättömiä teknisiä evästeitä sivuston toiminnan varmistamiseksi.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">7. Rekisteröidyn oikeudet</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      GDPR:n mukaisesti sinulla on oikeus:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                      <li>Saada pääsy henkilötietoihisi</li>
                      <li>Pyytää tietojesi oikaisemista tai poistamista</li>
                      <li>Vastustaa tietojesi käsittelyä</li>
                      <li>Pyytää tietojesi siirtämistä toiselle palveluntarjoajalle</li>
                      <li>Peruuttaa antamasi suostumus milloin tahansa</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      Voit käyttää oikeuksiasi ottamalla yhteyttä osoitteeseen: bachmann.art@gmail.com
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">8. Muutokset tietosuojaselosteeseen</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Pidätämme oikeuden päivittää tätä tietosuojaselostetta. Merkittävistä muutoksista 
                      ilmoitetaan sivustolla.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">9. Yhteydenotto</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Jos sinulla on kysyttävää tietosuojasta, ota yhteyttä:<br />
                      Sähköposti: bachmann.art@gmail.com
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </SlideshowProvider>
    </BookingModalProvider>
  );
};

export default PrivacyPolicy;
