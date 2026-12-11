import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { SectionHeading } from "../../components/common/SectionHeading";
import { Button } from "../../components/ui/Button";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container-lux">
          <SectionHeading title="Contactez-nous" subtitle="Une question ?" />

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Infos */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-display text-xl mb-1">Adresse</h3>
                  <p className="text-gray-600">
                    Avenue Habib Bourguiba, Sousse, Tunisie
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-display text-xl mb-1">Téléphone</h3>
                  <p className="text-gray-600">+216 73 000 000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-display text-xl mb-1">Email</h3>
                  <p className="text-gray-600">contact@lacasa-sousse.tn</p>
                </div>
              </div>
            </div>

            {/* Formulaire */}
            <form className="bg-white p-8 shadow-sm space-y-4">
              <div>
                <label className="block text-sm mb-1">Nom complet</label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Message</label>
                <textarea
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  rows={4}
                  required
                ></textarea>
              </div>
              <Button type="button" className="w-full py-4">
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
