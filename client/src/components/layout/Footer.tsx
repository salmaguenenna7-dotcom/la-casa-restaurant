import {
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container-lux grid md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-display tracking-widest mb-6">
            LA CASA
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Où le goût rencontre l'élégance. Une expérience culinaire
            méditerranéenne et italienne inoubliable au cœur de Sousse.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-white hover:text-gold transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="text-white hover:text-gold transition-colors"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="text-white hover:text-gold transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* Horaires */}
        <div>
          <h4 className="font-display text-lg mb-6">Horaires</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex justify-between">
              <span>Lun - Jeu</span> <span>11:00 - 23:00</span>
            </li>
            <li className="flex justify-between">
              <span>Ven - Sam</span> <span>11:00 - 00:00</span>
            </li>
            <li className="flex justify-between">
              <span>Dimanche</span> <span>12:00 - 23:00</span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-lg mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>
                Avenue Habib Bourguiba,
                <br />
                Sousse, Tunisie
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold shrink-0" />
              <span>+216 73 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold shrink-0" />
              <span>contact@lacasa-sousse.tn</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-display text-lg mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">
            Recevez nos offres exclusives.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Votre email"
              className="bg-transparent border border-gray-700 px-4 py-2 text-sm w-full focus:outline-none focus:border-gold"
            />
            <button className="bg-gold text-black px-4 py-2 text-sm uppercase tracking-wider font-medium hover:bg-white transition-colors">
              OK
            </button>
          </form>
        </div>
      </div>

      <div className="container-lux border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
        <p>
          © {new Date().getFullYear()} LA CASA — Restaurant & Lounge.
          Démonstration fictive.
        </p>
      </div>
    </footer>
  );
}
