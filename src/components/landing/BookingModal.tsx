import { useState, useEffect } from "react";
import { Calendar, X, Mail, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/contexts/BookingModalContext";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

export const BookingModal = () => {
  const { isOpen, closeModal } = useBookingModal();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);

  // Reset state when modal closes
  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setEmail("");
        setCompany("");
        setIsLoading(false);
        setIsSubmitted(false);
        setError("");
        setConsentGiven(false);
      }, 200);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeModal]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Virheellinen sähköpostiosoite");
      return;
    }

    if (!consentGiven) {
      setError("Hyväksy tietosuojakäytäntö jatkaaksesi");
      return;
    }

    setIsLoading(true);
    setSubmittedEmail(email);

    try {
      const { error } = await supabase.functions.invoke('send-waitlist-notification', {
        body: { email, company: company || undefined }
      });

      if (error) {
        console.error("Error sending notification:", error);
        setError("Lähetys epäonnistui. Yritä uudelleen.");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Error:", err);
      setError("Lähetys epäonnistui. Yritä uudelleen.");
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={closeModal}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-[450px] bg-card border border-border rounded-2xl p-8 shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Sulje"
        >
          <X className="w-6 h-6" />
        </button>

        {!isSubmitted ? (
          // Form State
          <div className="text-center">
            {/* Calendar Icon */}
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-8 h-8 text-primary" />
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Esittelyt alkavat maaliskuussa 2025
            </h2>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-8">
              Työmaa-Luotsi on tällä hetkellä pilottivaiheessa valittujen kumppaneiden kanssa. 
              Jätä yhteystietosi, niin ilmoitamme heti kun ajanvaraus aukeaa kaikille.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sähköpostiosoite *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="nimi@yritys.fi"
                  className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
                {error && (
                  <p className="mt-2 text-sm text-destructive">{error}</p>
                )}
              </div>

              {/* Company Input */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Yritys
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Rakennus Oy"
                  className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              {/* GDPR Consent Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-border bg-surface text-primary focus:ring-primary focus:ring-2"
                />
                <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed">
                  Hyväksyn{" "}
                  <Link 
                    to="/tietosuoja" 
                    target="_blank"
                    className="text-primary hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    tietosuojakäytännön
                  </Link>{" "}
                  ja annan suostumukseni tietojeni käsittelyyn. *
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isLoading || !consentGiven}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Lähetetään...
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    Ilmoita minulle
                  </>
                )}
              </Button>
            </form>

            {/* Trust Signal */}
            <p className="mt-6 text-xs text-muted-foreground/70">
              🔒 Emme jaa tietojasi kolmansille osapuolille. Lähetämme vain yhden ilmoituksen kun ajanvaraus aukeaa.
            </p>
          </div>
        ) : (
          // Success State
          <div className="text-center py-4">
            {/* Success Icon */}
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>

            {/* Success Heading */}
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Kiitos ilmoittautumisesta!
            </h2>

            {/* Success Message */}
            <p className="text-muted-foreground mb-2">
              Lähetimme vahvistuksen osoitteeseen
            </p>
            <p className="text-foreground font-medium mb-4">{submittedEmail}</p>

            {/* Sub-message */}
            <p className="text-sm text-muted-foreground mb-8">
              Ilmoitamme heti kun esittelyt aukeaa. Odotettu aika: maaliskuu 2025
            </p>

            {/* Close Button */}
            <Button
              variant="secondary"
              size="lg"
              onClick={closeModal}
              className="w-full"
            >
              Sulje
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
