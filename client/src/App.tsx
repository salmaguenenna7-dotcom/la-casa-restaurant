import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { CartDrawer } from "./components/cart/CartDrawer";
import { PageLoader } from "./components/common/PageLoader";
import { ScrollToTop } from "./components/layout/ScrollToTop"; // 👈 Nouvel import

// Chargement différé des pages (lazy loading)
const HomePage = lazy(() => import("./pages/public/HomePage"));
const MenuPage = lazy(() => import("./pages/public/MenuPage"));
const CheckoutPage = lazy(() => import("./pages/public/CheckoutPage"));
const ContactPage = lazy(() => import("./pages/public/ContactPage"));
const ReservationPage = lazy(() => import("./pages/public/ReservationPage"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));

function App() {
  return (
    <>
      {/* 👇 Remonte automatiquement en haut à chaque changement de page */}
      <ScrollToTop />

      {/* Le panier est accessible partout */}
      <CartDrawer />

      {/* Suspense affiche le loader pendant que les pages se chargent */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
