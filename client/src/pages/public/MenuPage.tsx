import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { SectionHeading } from "../../components/common/SectionHeading";
import { Search, Flame, Leaf } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useCart } from "../../context/CartContext"; // 👈 Import ajouté

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price_tnd: string;
  image_url: string;
  is_popular: boolean;
  is_vegetarian: boolean;
  category_name: string;
  category_slug: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");

  const { addItem } = useCart(); // 👈 Récupération de la fonction du panier

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/menu/categories")).data,
  });

  const { data: items, isLoading } = useQuery<MenuItem[]>({
    queryKey: ["menu-items", activeCategory, searchTerm],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (activeCategory) params.append("category", activeCategory);
      if (searchTerm) params.append("search", searchTerm);
      return (await axios.get(`http://localhost:4000/api/menu/items?${params}`))
        .data;
    },
  });

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container-lux">
          <SectionHeading title="Notre Menu" subtitle="Découvrez nos plats" />

          <div className="mb-12 space-y-6">
            <div className="relative max-w-md mx-auto">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Rechercher un plat..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setActiveCategory("")}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-colors ${
                  activeCategory === ""
                    ? "bg-gold text-black"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                Tout
              </button>
              {categories?.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-6 py-2 text-sm uppercase tracking-wider transition-colors ${
                    activeCategory === cat.slug
                      ? "bg-gold text-black"
                      : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-20 text-gray-500">
              Chargement du menu...
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items?.map((item) => (
                <div
                  key={item.id}
                  className="bg-white group overflow-hidden flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {item.is_popular && (
                        <span className="bg-gold text-black text-xs font-bold px-3 py-1 flex items-center gap-1">
                          <Flame size={12} /> Populaire
                        </span>
                      )}
                      {item.is_vegetarian && (
                        <span className="bg-olive text-white text-xs font-bold px-3 py-1 flex items-center gap-1">
                          <Leaf size={12} /> Végétarien
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display text-xl font-medium">
                        {item.name}
                      </h3>
                      <span className="text-gold font-bold">
                        {parseFloat(item.price_tnd).toFixed(3)} TND
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-6 flex-grow">
                      {item.description}
                    </p>

                    {/* 👇 Bouton modifié pour ajouter au panier */}
                    <Button
                      className="w-full py-3"
                      onClick={() =>
                        addItem({
                          id: item.id,
                          name: item.name,
                          price: parseFloat(item.price_tnd),
                          image_url: item.image_url,
                        })
                      }
                    >
                      Ajouter au panier
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
