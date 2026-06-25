"use client";

import { useState, useMemo } from "react";
import {
  Store,
  Check,
  X,
  Search,
  TrendingUp,
  Tag,
  Users,
  AlertTriangle,
  ChevronDown,
  Eye,
  MoreVertical,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";

const fmt = (n: number) => `$${n.toLocaleString("es-AR")}`;

interface Business {
  id: number;
  name: string;
  owner: string;
  email: string;
  category: string;
  address: string;
  plan: "Premium" | "Básico";
  status: "active" | "suspended";
  activeOffers: number;
  totalReservations: number;
  joinedDate: string;
  revenue: number;
}

const mockBusinesses: Business[] = [
  {
    id: 1,
    name: "URBAN STYLE CO.",
    owner: "Carlos Méndez",
    email: "contacto@urbanstyle.com.ar",
    category: "Moda Urbana",
    address: "Belgrano 357, Centro",
    plan: "Premium" as const,
    status: "active" as const,
    activeOffers: 12,
    totalReservations: 156,
    joinedDate: "15 Mar 2025",
    revenue: 284000,
  },
  {
    id: 2,
    name: "FOOTWEAR PLAZA",
    owner: "Laura Suárez",
    email: "ventas@footwearplaza.com.ar",
    category: "Calzado",
    address: "Av. Colón 1247, Nueva Córdoba",
    plan: "Básico" as const,
    status: "active" as const,
    activeOffers: 8,
    totalReservations: 89,
    joinedDate: "2 Abr 2025",
    revenue: 145000,
  },
  {
    id: 3,
    name: "MODA EXPRESS",
    owner: "Diego Flores",
    email: "info@modaexpress.com.ar",
    category: "Moda Femenina",
    address: "Obispo Trejo 85, Güemes",
    plan: "Premium" as const,
    status: "active" as const,
    activeOffers: 15,
    totalReservations: 234,
    joinedDate: "20 Mar 2025",
    revenue: 412000,
  },
  {
    id: 4,
    name: "DENIM STORE",
    owner: "Martín López",
    email: "denim@store.com.ar",
    category: "Jeans y Pantalones",
    address: "Rivadavia 486, Centro",
    plan: "Básico" as const,
    status: "suspended" as const,
    activeOffers: 0,
    totalReservations: 34,
    joinedDate: "10 May 2025",
    revenue: 67000,
  },
  {
    id: 5,
    name: "ACCESORIOS MX",
    owner: "Ana González",
    email: "ventas@accesoriosmx.com.ar",
    category: "Accesorios",
    address: "San Jerónimo 312, Centro",
    plan: "Premium" as const,
    status: "active" as const,
    activeOffers: 7,
    totalReservations: 78,
    joinedDate: "5 Jun 2025",
    revenue: 98000,
  },
];

export function AdminPanel() {
  const [businesses, setBusinesses] = useState<Business[]>(mockBusinesses);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "suspended">("all");
  const [filterPlan, setFilterPlan] = useState<"all" | "Premium" | "Básico">("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const toggleStatus = (id: number) => {
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const next = b.status === "active" ? "suspended" : "active";
        showToast(`${b.name} ${next === "active" ? "reactivado" : "suspendido"}`);
        return { ...b, status: next as "active" | "suspended", activeOffers: next === "suspended" ? 0 : b.activeOffers };
      })
    );
  };

  const filtered = useMemo(() => {
    let result = businesses;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.email.toLowerCase().includes(q) ||
          b.owner.toLowerCase().includes(q)
      );
    }
    if (filterStatus !== "all") result = result.filter((b) => b.status === filterStatus);
    if (filterPlan !== "all") result = result.filter((b) => b.plan === filterPlan);
    return result;
  }, [businesses, searchQuery, filterStatus, filterPlan]);

  const activeCount = businesses.filter((b) => b.status === "active").length;
  const suspendedCount = businesses.filter((b) => b.status === "suspended").length;
  const totalOffers = businesses.filter((b) => b.status === "active").reduce((s, b) => s + b.activeOffers, 0);
  const totalRevenue = businesses.reduce((s, b) => s + b.revenue, 0);

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-foreground">Looksy</h1>
              <span className="px-2.5 py-0.5 bg-accent/15 text-accent text-xs font-bold rounded-full">
                ADMIN
              </span>
            </div>
            <p className="text-muted-foreground text-sm">Gestión de comercios · Córdoba</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-foreground">Super Admin</p>
              <p className="text-xs text-muted-foreground">admin@looksy.com.ar</p>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-muted-foreground">Activos</span>
            </div>
            <p className="text-3xl font-bold text-green-600">{activeCount}</p>
            <p className="text-xs text-muted-foreground mt-1">comercios en la plataforma</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center">
                <ShieldOff className="w-5 h-5 text-red-500" />
              </div>
              <span className="text-sm text-muted-foreground">Suspendidos</span>
            </div>
            <p className="text-3xl font-bold text-red-500">{suspendedCount}</p>
            <p className="text-xs text-muted-foreground mt-1">requieren atención</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                <Tag className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">Ofertas activas</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{totalOffers}</p>
            <p className="text-xs text-muted-foreground mt-1">en toda la plataforma</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm text-muted-foreground">Volumen total</span>
            </div>
            <p className="text-2xl font-bold text-accent">{fmt(totalRevenue)}</p>
            <p className="text-xs text-muted-foreground mt-1">en reservas históricas</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between gap-4 flex-wrap">
            <h3 className="font-semibold text-foreground">
              Comercios registrados ({filtered.length})
            </h3>
            <div className="flex items-center gap-3">
              {/* Status filter */}
              <div className="flex rounded-lg overflow-hidden border border-border">
                {(["all", "active", "suspended"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilterStatus(s)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      filterStatus === s
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {s === "all" ? "Todos" : s === "active" ? "Activos" : "Suspendidos"}
                  </button>
                ))}
              </div>

              {/* Plan filter */}
              <div className="flex rounded-lg overflow-hidden border border-border">
                {(["all", "Premium", "Básico"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setFilterPlan(p)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      filterPlan === p
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {p === "all" ? "Todos los planes" : p}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar comercio..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-1.5 bg-secondary rounded-lg text-sm border-0 w-48 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Comercio</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Plan</th>
                <th className="text-center p-4 text-sm font-medium text-muted-foreground">Ofertas</th>
                <th className="text-center p-4 text-sm font-medium text-muted-foreground">Reservas</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Alta</th>
                <th className="text-center p-4 text-sm font-medium text-muted-foreground">Estado</th>
                <th className="text-center p-4 text-sm font-medium text-muted-foreground">Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <>
                  <tr
                    key={b.id}
                    className={`border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer ${
                      b.status === "suspended" ? "opacity-70" : ""
                    }`}
                    onClick={() => setExpandedId(expandedId === b.id ? null : b.id)}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          b.status === "active" ? "bg-primary/10" : "bg-muted"
                        }`}>
                          <Store className={`w-5 h-5 ${b.status === "active" ? "text-primary" : "text-muted-foreground"}`} />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-foreground">{b.name}</p>
                          <p className="text-xs text-muted-foreground">{b.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        b.plan === "Premium"
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary text-muted-foreground"
                      }`}>
                        {b.plan}
                      </span>
                    </td>
                    <td className="p-4 text-center text-sm font-medium text-foreground">{b.activeOffers}</td>
                    <td className="p-4 text-center text-sm font-medium text-foreground">{b.totalReservations}</td>
                    <td className="p-4 text-sm text-muted-foreground">{b.joinedDate}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                        b.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {b.status === "active" ? (
                          <><Check className="w-3 h-3" />Activo</>
                        ) : (
                          <><AlertTriangle className="w-3 h-3" />Suspendido</>
                        )}
                      </span>
                    </td>
                    <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => toggleStatus(b.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${
                          b.status === "active"
                            ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                            : "bg-green-50 text-green-600 hover:bg-green-100 border border-green-200"
                        }`}
                      >
                        {b.status === "active" ? "Suspender" : "Reactivar"}
                      </button>
                    </td>
                  </tr>
                  {expandedId === b.id && (
                    <tr key={`${b.id}-detail`} className="bg-muted/20">
                      <td colSpan={7} className="px-6 py-4">
                        <div className="grid grid-cols-4 gap-6 text-sm">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Propietario</p>
                            <p className="font-medium text-foreground">{b.owner}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Categoría</p>
                            <p className="font-medium text-foreground">{b.category}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Dirección</p>
                            <p className="font-medium text-foreground">{b.address}, Córdoba</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Volumen histórico</p>
                            <p className="font-bold text-accent">{fmt(b.revenue)}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-muted-foreground">
                    No se encontraron comercios
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-foreground text-background py-3 px-5 rounded-xl text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-200 z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
