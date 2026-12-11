import { Navbar } from "../../components/layout/Navbar";
import { Hero } from "../../components/home/Hero";
import { About } from "../../components/home/About";
import { FeaturedDishes } from "../../components/home/FeaturedDishes";
import { Footer } from "../../components/layout/Footer";

export default function HomePage() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedDishes />
      </main>
      <Footer />
    </div>
  );
}
