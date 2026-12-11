import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { SectionHeading } from "../../components/common/SectionHeading";
import { Button } from "../../components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState<number | null>(null);

  // Formulaire
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    orderType: "delivery", // 'delivery' ou 'takeaway'
    deliveryAddress: "",
    paymentMethod: "cash_on_delivery",
    specialInstructions: "",
  });

  const deliveryFee = formData.orderType === "delivery" ? 7.0 : 0;
  const finalTotal = total + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsLoading(true);
    try {
      const payload = {
        ...formData,
        items: items.map((item) => ({
          id: item.id,
          price: item.price,
          quantity: item.quantity,
        })),
      };

      const res = await axios.post("http://localhost:4000/api/orders", payload);
      setSuccessOrderId(res.data.orderId);
      clearCart();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la commande. Vérifiez vos informations.");
    } finally {
      setIsLoading(false);
    }
  };

  // Écran de succès après la commande
  if (successOrderId) {
    return (
      <div className="bg-cream min-h-screen">
        <Navbar />
        <div className="pt-40 pb-20 container-lux text-center">
          <CheckCircle2 size={80} className="mx-auto text-green-500 mb-6" />
          <h1 className="text-4xl font-display mb-4">Commande Confirmée !</h1>
          <p className="text-gray-600 mb-2">Merci pour votre commande.</p>
          <p className="text-lg font-bold mb-8">
            Numéro de commande : #{successOrderId}
          </p>
          <Button onClick={() => navigate("/menu")}>Retour au menu</Button>
        </div>
        <Footer />
      </div>
    );
  }

  // Si le panier est vide
  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display mb-4">Votre panier est vide</h2>
          <Button onClick={() => navigate("/menu")}>Voir le menu</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container-lux max-w-5xl">
          <SectionHeading title="Finaliser la commande" />

          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulaire */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 bg-white p-8 shadow-sm"
            >
              {/* Type de commande */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Type de commande
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="orderType"
                      value="delivery"
                      checked={formData.orderType === "delivery"}
                      onChange={(e) =>
                        setFormData({ ...formData, orderType: e.target.value })
                      }
                    />
                    Livraison (+7 TND)
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="orderType"
                      value="takeaway"
                      checked={formData.orderType === "takeaway"}
                      onChange={(e) =>
                        setFormData({ ...formData, orderType: e.target.value })
                      }
                    />
                    À emporter
                  </label>
                </div>
              </div>

              {/* Infos client */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Nom complet
                </label>
                <input
                  required
                  type="text"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Téléphone
                </label>
                <input
                  required
                  type="tel"
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.customerPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, customerPhone: e.target.value })
                  }
                />
              </div>

              {/* Adresse si livraison */}
              {formData.orderType === "delivery" && (
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Adresse de livraison
                  </label>
                  <textarea
                    required
                    className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                    rows={2}
                    value={formData.deliveryAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        deliveryAddress: e.target.value,
                      })
                    }
                  />
                </div>
              )}

              {/* Paiement */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Moyen de paiement
                </label>
                <select
                  className="w-full p-3 border border-gray-200 focus:border-gold outline-none"
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentMethod: e.target.value })
                  }
                >
                  <option value="cash_on_delivery">
                    Espèces à la livraison
                  </option>
                  <option value="pay_at_pickup">Espèces au retrait</option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full py-4"
                disabled={isLoading}
              >
                {isLoading
                  ? "Traitement..."
                  : `Confirmer la commande (${finalTotal.toFixed(3)} TND)`}
              </Button>
            </form>

            {/* Résumé du panier */}
            <div className="bg-gray-50 p-8 h-fit">
              <h3 className="font-display text-xl mb-6">Résumé</h3>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-medium">
                      {(item.price * item.quantity).toFixed(3)} TND
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{total.toFixed(3)} TND</span>
                </div>
                <div className="flex justify-between">
                  <span>Frais de livraison</span>
                  <span>{deliveryFee.toFixed(3)} TND</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 mt-2">
                  <span>Total</span>
                  <span className="text-gold">{finalTotal.toFixed(3)} TND</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
