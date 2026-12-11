import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  LayoutDashboard,
  ShoppingBag,
  Utensils,
  Calendar,
  Users,
  LogOut,
  Plus,
} from "lucide-react";
import { MenuFormModal } from "../../components/admin/MenuFormModal";
import { Button } from "../../components/ui/Button";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const queryClient = useQueryClient();

  // Récupérer les commandes
  const { data: orders, isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/orders")).data,
  });

  // Récupérer les réservations
  const { data: reservations, isLoading: isLoadingRes } = useQuery({
    queryKey: ["admin-reservations"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/reservations")).data,
  });

  // Récupérer les plats et catégories
  const { data: menuItems, isLoading: isLoadingMenu } = useQuery({
    queryKey: ["admin-menu"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/menu/items")).data,
  });
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/menu/categories")).data,
  });

  // 👇 NOUVEAU : Récupérer les clients
  const { data: customers, isLoading: isLoadingCust } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () =>
      (await axios.get("http://localhost:4000/api/orders/customers/list")).data,
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return axios.patch(`http://localhost:4000/api/orders/${id}/status`, {
        status,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });

  const totalRevenue =
    orders?.reduce((sum: number, order: any) => sum + Number(order.total), 0) ||
    0;
  const totalOrders = orders?.length || 0;

  return (
    <div className="flex h-screen bg-gray-100 font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white flex flex-col">
        <div className="p-6 text-2xl font-display tracking-widest border-b border-gray-800">
          LA CASA{" "}
          <span className="text-gold text-sm block tracking-normal mt-1">
            Admin Panel
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === "overview" ? "bg-gold text-black font-medium" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
          >
            <LayoutDashboard size={18} /> Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === "orders" ? "bg-gold text-black font-medium" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
          >
            <ShoppingBag size={18} /> Commandes
          </button>
          <button
            onClick={() => setActiveTab("menu")}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === "menu" ? "bg-gold text-black font-medium" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
          >
            <Utensils size={18} /> Menu
          </button>
          <button
            onClick={() => setActiveTab("reservations")}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === "reservations" ? "bg-gold text-black font-medium" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
          >
            <Calendar size={18} /> Réservations
          </button>
          <button
            onClick={() => setActiveTab("customers")}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === "customers" ? "bg-gold text-black font-medium" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
          >
            <Users size={18} /> Clients
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-400 hover:text-white transition-colors">
            <LogOut size={18} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-display capitalize text-black">
            {activeTab === "overview" ? "Vue d'ensemble" : activeTab}
          </h1>

          {activeTab === "menu" && (
            <Button
              onClick={() => setIsMenuModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Plus size={18} /> Ajouter un plat
            </Button>
          )}
        </header>

        {/* --- ONGLET VUE D'ENSEMBLE --- */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-2">Revenu Total</p>
                <h2 className="text-3xl font-display text-black">
                  {totalRevenue.toFixed(3)}{" "}
                  <span className="text-lg text-gold">TND</span>
                </h2>
              </div>
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-2">Commandes Totales</p>
                <h2 className="text-3xl font-display text-black">
                  {totalOrders}
                </h2>
              </div>
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-2">
                  Commandes en attente
                </p>
                <h2 className="text-3xl font-display text-black">
                  {orders?.filter((o: any) => o.status === "pending").length ||
                    0}
                </h2>
              </div>
            </div>
          </div>
        )}

        {/* --- ONGLET COMMANDES --- */}
        {activeTab === "orders" && (
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      Chargement...
                    </td>
                  </tr>
                ) : (
                  orders?.map((order: any) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">#{order.id}</td>
                      <td className="px-6 py-4">
                        {order.customer_name}
                        <span className="block text-xs text-gray-400">
                          {order.customer_phone}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium">
                        {Number(order.total).toFixed(3)} TND
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            order.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : order.status === "delivered"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          className="text-sm border border-gray-200 rounded p-1 outline-none focus:border-gold"
                          value={order.status}
                          onChange={(e) =>
                            statusMutation.mutate({
                              id: order.id,
                              status: e.target.value,
                            })
                          }
                        >
                          <option value="pending">En attente</option>
                          <option value="confirmed">Confirmée</option>
                          <option value="preparing">En préparation</option>
                          <option value="delivered">Livrée</option>
                          <option value="cancelled">Annulée</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* --- ONGLET MENU --- */}
        {activeTab === "menu" && (
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                <tr>
                  <th className="px-6 py-4">Plat</th>
                  <th className="px-6 py-4">Catégorie</th>
                  <th className="px-6 py-4">Prix</th>
                  <th className="px-6 py-4">Disponible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoadingMenu ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8">
                      Chargement...
                    </td>
                  </tr>
                ) : (
                  menuItems?.map((item: any) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium flex items-center gap-3">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                        {item.name}
                      </td>
                      <td className="px-6 py-4">{item.category_name}</td>
                      <td className="px-6 py-4 font-medium">
                        {Number(item.price_tnd).toFixed(3)} TND
                      </td>
                      <td className="px-6 py-4">
                        {item.is_available ? (
                          <span className="text-green-600 text-sm font-medium">
                            Oui
                          </span>
                        ) : (
                          <span className="text-red-500 text-sm font-medium">
                            Non
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* --- ONGLET RÉSERVATIONS --- */}
        {activeTab === "reservations" && (
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                <tr>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Heure</th>
                  <th className="px-6 py-4">Personnes</th>
                  <th className="px-6 py-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoadingRes ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      Chargement...
                    </td>
                  </tr>
                ) : reservations?.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500">
                      Aucune réservation pour le moment.
                    </td>
                  </tr>
                ) : (
                  reservations?.map((res: any) => (
                    <tr key={res.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">
                        {res.customer_name}
                        <span className="block text-xs text-gray-400">
                          {res.customer_phone}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {new Date(res.reservation_date).toLocaleDateString(
                          "fr-FR",
                        )}
                      </td>
                      <td className="px-6 py-4">{res.reservation_time}</td>
                      <td className="px-6 py-4">{res.guests} pers.</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                          {res.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* --- ONGLET CLIENTS (Connecté) --- */}
        {activeTab === "customers" && (
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                <tr>
                  <th className="px-6 py-4">Nom du client</th>
                  <th className="px-6 py-4">Téléphone</th>
                  <th className="px-6 py-4">Commandes</th>
                  <th className="px-6 py-4">Total dépensé</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoadingCust ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8">
                      Chargement...
                    </td>
                  </tr>
                ) : customers?.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-500">
                      Aucun client pour le moment.
                    </td>
                  </tr>
                ) : (
                  customers?.map((cust: any, index: number) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">
                        {cust.customer_name}
                      </td>
                      <td className="px-6 py-4">{cust.customer_phone}</td>
                      <td className="px-6 py-4">
                        <span className="bg-gray-100 text-gray-800 text-xs font-bold px-2 py-1 rounded">
                          {cust.total_orders}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gold">
                        {Number(cust.total_spent).toFixed(3)} TND
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modal d'ajout de plat */}
      <MenuFormModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        categories={categories || []}
      />
    </div>
  );
}
