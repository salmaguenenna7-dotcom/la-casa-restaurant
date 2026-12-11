import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { useCart } from "../../context/CartContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Accueil", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Réservation", path: "/reservation" },
    { name: "Contact", path: "/contact" },
  ];

  // 👇 Fonction pour remonter en haut de page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-black/90 backdrop-blur-md py-4"
          : "bg-transparent py-6",
      )}
    >
      <div className="container-lux flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={scrollToTop}
          className="text-2xl font-display text-white tracking-widest"
        >
          LA CASA
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={scrollToTop} // 👈 Ajouté ici
              className="text-sm tracking-widest uppercase text-cream/80 hover:text-gold transition-colors"
            >
              {link.name}
            </Link>
          ))}

          <div className="flex items-center gap-6 pl-4 border-l border-white/20">
            <button
              onClick={() => setIsOpen(true)}
              className="relative text-white hover:text-gold transition-colors focus:outline-none"
              aria-label="Ouvrir le panier"
            >
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <Link to="/reservation" onClick={scrollToTop}>
              <Button variant="outline" className="py-2 px-6">
                Réserver
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black text-white absolute top-full left-0 w-full py-6 px-6 flex flex-col space-y-4 shadow-2xl">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToTop(); // 👈 Ajouté ici
              }}
              className="text-lg uppercase tracking-widest hover:text-gold"
            >
              {link.name}
            </Link>
          ))}

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsOpen(true);
            }}
            className="flex items-center gap-3 text-lg uppercase tracking-widest hover:text-gold text-left"
          >
            <ShoppingCart size={20} />
            Panier ({itemCount})
          </button>

          <Link
            to="/reservation"
            onClick={() => {
              setIsMobileMenuOpen(false);
              scrollToTop();
            }}
          >
            <Button variant="outline" className="w-full mt-4">
              Réserver
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
