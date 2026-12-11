import { useState } from "react";
import axios from "axios";
import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { SectionHeading } from "../../components/common/SectionHeading";
import { Button } from "../../components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function ReservationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post("http://localhost:4000/api/reservations", formData);
      setSuccess(true);
    } catch (error: any) {
      alert(error.response?.data?.message || "Erreur lors de la réservation.");
    } finally {
      setIsLoading(false);
    }
  };

  // Écran de succès
  if (success) {
    return (
      <div className="bg-cream min-h-screen">
        <Navbar />
        <div className="pt-40 pb-20 container-lux text-center">
          <CheckCircle2 size={80} className="mx-auto text-green-500 mb-6" />
          <h1 className="text-4xl font-display mb-4">
            Réservation Enregistrée !
          </h1>
          <p className="text-gray-600 mb-8">
            Nous avons bien reçu votre demande. Un membre de notre équipe vous
            contactera pour confirmer.
          </p>
          <Button onClick={() => setSuccess(false)}>
            Faire une autre réservation
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container-lux max-w-2xl">
          <SectionHeading
            title="Réserver une table"
            subtitle="Réservez votre moment"
          />

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 shadow-sm space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-1">Date</label>
                <input
                  required
                  type="date"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Heure</label>
                <input
                  required
                  type="time"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Nombre de personnes</label>
              <input
                required
                type="number"
                min="1"
                className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                value={formData.guests}
                onChange={(e) =>
                  setFormData({ ...formData, guests: Number(e.target.value) })
                }
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Nom complet</label>
              <input
                required
                type="text"
                className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  required
                  type="email"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Téléphone</label>
                <input
                  required
                  type="tel"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <Button type="submit" className="w-full py-4" disabled={isLoading}>
              {isLoading ? "Traitement..." : "Confirmer la réservation"}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
