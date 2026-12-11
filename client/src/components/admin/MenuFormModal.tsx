import { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/Button";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  categories: any[];
}

export function MenuFormModal({ isOpen, onClose, categories }: Props) {
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    priceTnd: "",
    description: "",
    ingredients: "",
    imageUrl: "",
    isVegetarian: false,
    isPopular: false,
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post("http://localhost:4000/api/menu", formData);
      queryClient.invalidateQueries({ queryKey: ["admin-menu"] });
      queryClient.invalidateQueries({ queryKey: ["menu-items"] }); // Pour rafraichir la page publique
      onClose();
      alert("Plat ajouté avec succès !");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du plat.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-display">Ajouter un plat</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Nom du plat</label>
              <input
                required
                type="text"
                className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Prix (TND)</label>
              <input
                required
                type="number"
                step="0.001"
                className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
                value={formData.priceTnd}
                onChange={(e) =>
                  setFormData({ ...formData, priceTnd: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Catégorie</label>
            <select
              required
              className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
              value={formData.categoryId}
              onChange={(e) =>
                setFormData({ ...formData, categoryId: e.target.value })
              }
            >
              <option value="">Sélectionner une catégorie</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              required
              className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
              rows={2}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm mb-1">
              Ingrédients (optionnel)
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
              value={formData.ingredients}
              onChange={(e) =>
                setFormData({ ...formData, ingredients: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm mb-1">
              URL de l'image (optionnel)
            </label>
            <input
              type="url"
              className="w-full p-2 border border-gray-200 rounded focus:border-gold outline-none"
              placeholder="https://..."
              value={formData.imageUrl}
              onChange={(e) =>
                setFormData({ ...formData, imageUrl: e.target.value })
              }
            />
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={formData.isVegetarian}
                onChange={(e) =>
                  setFormData({ ...formData, isVegetarian: e.target.checked })
                }
              />
              Végétarien
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={formData.isPopular}
                onChange={(e) =>
                  setFormData({ ...formData, isPopular: e.target.checked })
                }
              />
              Populaire
            </label>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-black"
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Ajout..." : "Ajouter le plat"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
