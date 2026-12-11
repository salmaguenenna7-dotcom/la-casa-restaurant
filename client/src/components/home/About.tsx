import { motion } from "framer-motion";
import { SectionHeading } from "../common/SectionHeading";

export function About() {
  return (
    <section className="py-24 bg-cream">
      <div className="container-lux">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop"
              alt="Intérieur du restaurant LA CASA"
              className="w-full h-full object-cover shadow-2xl"
            />
            {/* Élément décoratif doré */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-gold -z-10" />
          </motion.div>

          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              title="Notre Histoire"
              subtitle="Depuis 2010"
              centered={false}
            />
            <p className="text-gray-600 leading-relaxed mb-6">
              Au cœur de Sousse, LA CASA est bien plus qu'un simple restaurant.
              C'est une invitation au voyage sensoriel, où la tradition
              culinaire méditerranéenne rencontre l'élégance de la cuisine
              italienne moderne.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              Chaque plat est une œuvre d'art, préparée avec des ingrédients
              frais sélectionnés avec soin par notre chef. Que ce soit pour un
              dîner romantique, une célébration entre amis ou un moment de
              détente au lounge, nous vous accueillons dans un cadre chaleureux
              et raffiné.
            </p>

            {/* Signature fictive */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-[1px] bg-gold" />
              <span className="font-display italic text-2xl text-black">
                La Casa
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
