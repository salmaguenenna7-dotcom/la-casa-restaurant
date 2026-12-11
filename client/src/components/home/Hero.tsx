import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1920&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-6"
        >
          Bienvenue à La Casa
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-8 leading-tight"
        >
          Où le Goût Rencontre <br />
          <span className="italic font-light">l'Élégance</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          {/* 👇 Bouton 1 : Lien vers le menu */}
          <Link to="/menu" className="w-full sm:w-auto">
            <Button className="w-full">Explorer le Menu</Button>
          </Link>

          {/* 👇 Bouton 2 : Lien vers la réservation */}
          <Link to="/reservation" className="w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full text-white border-white hover:bg-white hover:text-black"
            >
              Réserver une table
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
