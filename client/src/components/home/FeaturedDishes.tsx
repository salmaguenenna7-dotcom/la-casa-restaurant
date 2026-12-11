import { motion } from "framer-motion";
import { SectionHeading } from "../common/SectionHeading";

// Données de démo (on utilisera l'API plus tard)
const dishes = [
  {
    id: 1,
    name: "Tagliatelle al Tartufo",
    description: "Pâtes fraîches à la crème de truffe noire et parmesan.",
    price: "32.000 TND",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Filet de Bœuf Rossini",
    description:
      "Filet de bœuf poêlé, escalope de foie gras et sauce aux truffes.",
    price: "55.000 TND",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Saumon Grillé",
    description: "Pavé de saumon grillé, légumes de saison et sauce citronnée.",
    price: "38.000 TND",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
  },
];

export function FeaturedDishes() {
  return (
    <section className="py-24 bg-white">
      <div className="container-lux">
        <SectionHeading title="Nos Spécialités" subtitle="Sélection du Chef" />

        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              {/* Image avec effet de zoom au survol */}
              <div className="relative h-[400px] overflow-hidden mb-6">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              </div>

              <div className="text-center">
                <h3 className="font-display text-2xl mb-2 group-hover:text-gold transition-colors">
                  {dish.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 px-4">
                  {dish.description}
                </p>
                <span className="text-gold font-medium tracking-wider">
                  {dish.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
