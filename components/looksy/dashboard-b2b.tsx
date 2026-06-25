"use client";

import { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard,
  RefreshCcw,
  Tag,
  Store,
  BarChart3,
  Plug,
  Bookmark,
  Navigation,
  MessageCircle,
  TrendingUp,
  Calendar,
  ChevronDown,
  Check,
  Clock,
  Upload,
  ExternalLink,
  Search,
  X,
  Plus,
  Edit,
  Trash2,
  Image,
  Bell,
  Zap,
  LogOut,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ── Helpers ────────────────────────────────────────────────────────────────

const fmt = (n: number) => `$${n.toLocaleString("es-AR")}`;

// ── Mock Data ──────────────────────────────────────────────────────────────

const visitTrendData = [
  { date: "1 Jun", visits: 120 },
  { date: "5 Jun", visits: 180 },
  { date: "10 Jun", visits: 210 },
  { date: "15 Jun", visits: 280 },
  { date: "20 Jun", visits: 320 },
  { date: "25 Jun", visits: 290 },
  { date: "30 Jun", visits: 380 },
];

const dailyAverageData = [
  { day: "Lun", avg: 45 },
  { day: "Mar", avg: 52 },
  { day: "Mié", avg: 48 },
  { day: "Jue", avg: 61 },
  { day: "Vie", avg: 78 },
  { day: "Sáb", avg: 92 },
  { day: "Dom", avg: 65 },
];

const categoryData = [
  { name: "Camperas", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Zapatillas", value: 35, color: "hsl(var(--chart-2))" },
  { name: "Camisetas", value: 12, color: "hsl(var(--chart-3))" },
  { name: "Otros", value: 8, color: "hsl(var(--chart-4))" },
];

const initialOfferPerformance = [
  {
    id: 1,
    name: "Campera Biker de Cuero",
    price: 152000,
    originalPrice: 190000,
    discount: 20,
    category: "Camperas",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop",
    saved: 128,
    routes: 45,
    whatsapp: 23,
    reservations: 4,
    status: "active",
    expiresAt: "15 Jul 2025",
  },
  {
    id: 2,
    name: "Zapatillas Air Max Classic",
    price: 120000,
    originalPrice: 160000,
    discount: 25,
    category: "Zapatillas",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop",
    saved: 342,
    routes: 89,
    whatsapp: 56,
    reservations: 8,
    status: "active",
    expiresAt: "20 Jul 2025",
  },
  {
    id: 3,
    name: "Vestido Midi Floral",
    price: 56000,
    originalPrice: 80000,
    discount: 30,
    category: "Vestidos",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&h=100&fit=crop",
    saved: 89,
    routes: 34,
    whatsapp: 18,
    reservations: 2,
    status: "paused",
    expiresAt: "10 Jul 2025",
  },
  {
    id: 4,
    name: "Jeans Slim Fit Premium",
    price: 63000,
    originalPrice: 90000,
    discount: 30,
    category: "Pantalones",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
    saved: 201,
    routes: 67,
    whatsapp: 41,
    reservations: 6,
    status: "active",
    expiresAt: "25 Jul 2025",
  },
];

const initialInventoryData = [
  {
    id: 1,
    name: "Campera Biker de Cuero",
    price: 190000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop",
    source: "shopify",
    status: "synced",
    importDate: "2025-06-15",
  },
  {
    id: 2,
    name: "Zapatillas Air Max Classic",
    price: 160000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop",
    source: "instagram",
    status: "synced",
    importDate: "2025-06-15",
  },
  {
    id: 3,
    name: "Vestido Midi Floral",
    price: 80000,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&h=100&fit=crop",
    source: "whatsapp",
    status: "pending",
    importDate: "2025-06-16",
  },
  {
    id: 4,
    name: "Jeans Slim Fit Premium",
    price: 90000,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
    source: "csv",
    status: "synced",
    importDate: "2025-06-14",
  },
  {
    id: 5,
    name: "Camiseta Básica Algodón",
    price: 29000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
    source: "shopify",
    status: "synced",
    importDate: "2025-06-15",
  },
];

// ── Types ──────────────────────────────────────────────────────────────────

type SidebarItem = "dashboard" | "sync" | "offers" | "profile" | "metrics" | "integrations";

interface Notification {
  id: number;
  message: string;
  time: string;
  read: boolean;
}

// ── Dashboard Login Screen ─────────────────────────────────────────────────

function DashboardLoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("contacto@urbanstyle.com.ar");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Looksy</h1>
          <p className="text-muted-foreground">Panel de Comerciante</p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
          <h2 className="text-lg font-semibold text-foreground mb-6">Ingresá a tu cuenta</h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full px-4 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Contraseña</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  placeholder="Tu contraseña"
                  className="w-full px-4 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary pr-11"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              onClick={handleLogin}
              disabled={!email || loading}
              className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {loading ? "Ingresando..." : "Ingresar al panel"}
            </button>

            <button
              onClick={handleLogin}
              className="w-full py-3 bg-secondary text-foreground rounded-xl font-medium flex items-center justify-center gap-3 transition-all active:scale-95 border border-border"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continuar con Google
            </button>
          </div>

          <div className="flex items-center justify-between mt-6 text-sm">
            <button className="text-primary hover:underline">¿Olvidaste tu contraseña?</button>
            <button onClick={handleLogin} className="text-muted-foreground hover:text-foreground transition-colors">
              Registrá tu local →
            </button>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-6 bg-secondary rounded-lg p-3">
            Demo: ingresá con cualquier contraseña para explorar el panel
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Root Component ─────────────────────────────────────────────────────────

export function DashboardB2B() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <DashboardLoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return <DashboardB2BContent onLogout={() => setIsAuthenticated(false)} />;
}

function DashboardB2BContent({ onLogout }: { onLogout: () => void }) {
  const [activeSection, setActiveSection] = useState<SidebarItem>("dashboard");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      message: "Gastón R. reservó Campera Biker de Cuero (Talle M)",
      time: "Hace 3 min",
      read: false,
    },
    {
      id: 2,
      message: "Luciana P. reservó Jeans Slim Fit (Talle 30)",
      time: "Hace 18 min",
      read: true,
    },
  ]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Simula una nueva reserva en tiempo real
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotif: Notification = {
        id: Date.now(),
        message: "Valentina M. reservó Zapatillas Air Max Classic (Talle 38)",
        time: "Ahora mismo",
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
      showToast("🔔 Nueva reserva: Valentina M. reservó Zapatillas Air Max");
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setShowNotifPanel(false);
  };

  return (
    <div className="flex min-h-screen bg-muted/30 relative">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-primary tracking-tight">Looksy</h1>
          <p className="text-sm text-muted-foreground">Panel de Comerciante</p>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarNavItem icon={LayoutDashboard} label="Resumen" active={activeSection === "dashboard"} onClick={() => setActiveSection("dashboard")} />
          <SidebarNavItem icon={RefreshCcw} label="Sincronización" active={activeSection === "sync"} onClick={() => setActiveSection("sync")} />
          <SidebarNavItem icon={Tag} label="Mis Ofertas" active={activeSection === "offers"} onClick={() => setActiveSection("offers")} />
          <SidebarNavItem icon={Store} label="Perfil de Local" active={activeSection === "profile"} onClick={() => setActiveSection("profile")} />
          <SidebarNavItem icon={BarChart3} label="Métricas" active={activeSection === "metrics"} onClick={() => setActiveSection("metrics")} />
          <SidebarNavItem icon={Plug} label="Integraciones" active={activeSection === "integrations"} onClick={() => setActiveSection("integrations")} />
        </nav>

        {/* Notification bell */}
        <div className="relative mt-4">
          <button
            onClick={() => setShowNotifPanel(!showNotifPanel)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm"
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <Bell className="w-4 h-4" />
              Reservas
            </span>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 bg-accent text-accent-foreground text-xs font-bold rounded-full min-w-[20px] text-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifPanel && (
            <div className="absolute bottom-12 left-0 right-0 bg-card border border-border rounded-xl shadow-xl p-3 z-20">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-foreground">Notificaciones en tiempo real</h4>
                <button onClick={() => setShowNotifPanel(false)}>
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-2.5 rounded-lg text-xs ${
                      notif.read ? "bg-secondary" : "bg-accent/10 border border-accent/20"
                    }`}
                  >
                    <p className={`font-medium leading-snug ${notif.read ? "text-foreground" : "text-accent"}`}>
                      {!notif.read && "🔔 "}{notif.message}
                    </p>
                    <p className="text-muted-foreground mt-1">{notif.time}</p>
                  </div>
                ))}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="w-full mt-2 text-xs text-primary text-center py-1.5 hover:bg-primary/5 rounded transition-colors"
                >
                  Marcar todas como leídas
                </button>
              )}
            </div>
          )}
        </div>

        {/* Store Card */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Store className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-foreground truncate">URBAN STYLE CO.</p>
              <p className="text-xs text-muted-foreground">Plan Premium</p>
            </div>
            <button
              onClick={onLogout}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              title="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {activeSection === "dashboard" && <DashboardSection showToast={showToast} />}
        {activeSection === "sync" && <SyncSection showToast={showToast} />}
        {activeSection === "offers" && <OffersSection showToast={showToast} />}
        {activeSection === "profile" && <ProfileSection showToast={showToast} />}
        {activeSection === "metrics" && <MetricsSection />}
        {activeSection === "integrations" && <IntegrationsSection showToast={showToast} />}
      </main>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-foreground text-background py-3 px-5 rounded-xl text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-200 z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

// ── Sidebar Nav Item ───────────────────────────────────────────────────────

function SidebarNavItem({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );
}

// ── Dashboard Section ──────────────────────────────────────────────────────

function DashboardSection({ showToast }: { showToast: (msg: string) => void }) {
  const [selectedMonth, setSelectedMonth] = useState("Junio 2025");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const months = ["Marzo 2025", "Abril 2025", "Mayo 2025", "Junio 2025"];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Intención de Visita</h1>
          <p className="text-muted-foreground">Últimos 30 días</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            {selectedMonth}
            <ChevronDown className={`w-4 h-4 transition-transform ${showDatePicker ? "rotate-180" : ""}`} />
          </button>
          {showDatePicker && (
            <div className="absolute right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10 py-1 min-w-[160px]">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => {
                    setSelectedMonth(month);
                    setShowDatePicker(false);
                    showToast(`Datos de ${month} cargados`);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors ${
                    month === selectedMonth ? "text-primary font-medium" : "text-foreground"
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPICard title="Ofertas Guardadas" value="1.248" growth={12.5} icon={Bookmark} />
        <KPICard title="Pedidos de Dirección" value="456" growth={8.3} icon={Navigation} />
        <KPICard title="Clics en WhatsApp" value="234" growth={15.2} icon={MessageCircle} />
        <KPICard title="Reservas Activas" value="20" growth={25.0} icon={Zap} accent />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="col-span-2 bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-4 text-foreground">Tendencia de Visitas</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={visitTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
              <Area type="monotone" dataKey="visits" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.15)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-4 text-foreground">Interés por Categoría</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-muted-foreground">{cat.name}</span>
                </div>
                <span className="font-medium text-foreground">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-card rounded-xl p-4 border border-border mb-6">
        <h3 className="font-semibold mb-4 text-foreground">Promedio Diario de Interacciones</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={dailyAverageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
            <Bar dataKey="avg" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Rendimiento por Oferta Individual</h3>
        </div>
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Producto</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Precio</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">Guardados</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">Rutas</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">WhatsApp</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">Reservas</th>
            </tr>
          </thead>
          <tbody>
            {initialOfferPerformance.map((offer) => (
              <tr key={offer.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={offer.image} alt={offer.name} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="font-medium text-sm text-foreground">{offer.name}</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-foreground">{fmt(offer.price)}</td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-sm font-medium">
                    <Bookmark className="w-3 h-3" />{offer.saved}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary text-secondary-foreground rounded text-sm font-medium">
                    <Navigation className="w-3 h-3" />{offer.routes}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded text-sm font-medium">
                    <MessageCircle className="w-3 h-3" />{offer.whatsapp}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/15 text-accent rounded text-sm font-bold">
                    <Zap className="w-3 h-3" />{offer.reservations}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── KPI Card ───────────────────────────────────────────────────────────────

function KPICard({
  title,
  value,
  growth,
  icon: Icon,
  accent,
}: {
  title: string;
  value: string;
  growth: number;
  icon: React.ComponentType<{ className?: string }>;
  accent?: boolean;
}) {
  return (
    <div className={`rounded-xl p-4 border hover:shadow-md transition-shadow ${accent ? "bg-accent/5 border-accent/20" : "bg-card border-border"}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent ? "bg-accent/15" : "bg-primary/10"}`}>
          <Icon className={`w-5 h-5 ${accent ? "text-accent" : "text-primary"}`} />
        </div>
        <span className="flex items-center gap-1 text-sm font-medium text-green-600">
          <TrendingUp className="w-4 h-4" />+{growth}%
        </span>
      </div>
      <p className={`text-2xl font-bold mb-1 ${accent ? "text-accent" : "text-foreground"}`}>{value}</p>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
}

// ── Sync Section ───────────────────────────────────────────────────────────

function SyncSection({ showToast }: { showToast: (msg: string) => void }) {
  const [inventoryData, setInventoryData] = useState(initialInventoryData);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | "synced" | "pending">("all");
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>(["WhatsApp Business", "Shopify", "CSV Import"]);

  const filteredInventory = useMemo(() => {
    let result = inventoryData;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((item) => item.name.toLowerCase().includes(q));
    }
    if (statusFilter !== "all") {
      result = result.filter((item) => item.status === statusFilter);
    }
    return result;
  }, [inventoryData, searchQuery, statusFilter]);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setInventoryData((prev) => prev.map((item) => ({ ...item, status: "synced" as const })));
      setIsSyncing(false);
      showToast("Sincronización completada exitosamente");
    }, 2000);
  };

  const toggleIntegration = (name: string) => {
    setConnectedIntegrations((prev) => {
      if (prev.includes(name)) {
        showToast(`${name} desconectado`);
        return prev.filter((i) => i !== name);
      }
      showToast(`${name} conectado exitosamente`);
      return [...prev, name];
    });
  };

  const syncedCount = inventoryData.filter((i) => i.status === "synced").length;
  const pendingCount = inventoryData.filter((i) => i.status === "pending").length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Sincronización de Catálogos</h1>
        <p className="text-muted-foreground">Conectá tus canales de venta</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { name: "WhatsApp Business", icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
          { name: "Shopify", icon: "https://cdn.shopify.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-shopping-bag-full-color-66166b2e55d67988b56b4bd28b63c271e2b9713358cb723070a92bde17ad7571.svg" },
          { name: "Instagram Shopping", icon: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" },
          { name: "CSV Import", icon: "" },
        ].map((integration) => {
          const isConnected = connectedIntegrations.includes(integration.name);
          return (
            <div key={integration.name} className={`bg-card rounded-xl p-4 border ${isConnected ? "border-primary" : "border-border"} flex flex-col items-center gap-3 hover:shadow-md transition-all`}>
              {integration.icon ? (
                <img src={integration.icon} alt={integration.name} className="w-12 h-12 object-contain" />
              ) : (
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Upload className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
              <p className="font-medium text-sm text-center text-foreground">{integration.name}</p>
              <button
                onClick={() => toggleIntegration(integration.name)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all active:scale-95 ${isConnected ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground"}`}
              >
                {isConnected ? "Conectado" : "Conectar"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-primary/5 rounded-xl p-4 border border-primary/20 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center ${isSyncing ? "animate-spin" : ""}`}>
            {isSyncing ? <RefreshCcw className="w-6 h-6 text-primary" /> : <Check className="w-6 h-6 text-primary" />}
          </div>
          <div>
            <p className="font-semibold text-lg text-foreground">
              Sincronizados: {syncedCount} / {inventoryData.length}
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {isSyncing ? "Sincronizando..." : "Última sincronización: Hace 5 min"}
              {pendingCount > 0 && <span className="text-accent font-medium">({pendingCount} pendientes)</span>}
            </p>
          </div>
        </div>
        <button
          onClick={handleSync}
          disabled={isSyncing}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
          {isSyncing ? "Sincronizando..." : "Sincronizar Ahora"}
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between gap-4">
          <h3 className="font-semibold text-foreground">Inventario Sincronizado</h3>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg overflow-hidden border border-border">
              {(["all", "synced", "pending"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${statusFilter === status ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary"}`}
                >
                  {status === "all" ? "Todos" : status === "synced" ? "Sincronizados" : "Pendientes"}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar producto..."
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
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Producto</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Precio</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">Origen</th>
              <th className="text-center p-4 text-sm font-medium text-muted-foreground">Estado</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Fecha Import</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="font-medium text-sm text-foreground">{item.name}</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-foreground">{fmt(item.price)}</td>
                <td className="p-4 text-center"><SourceBadge source={item.source} /></td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${item.status === "synced" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {item.status === "synced" ? <><Check className="w-3 h-3" />Sincronizado</> : <><Clock className="w-3 h-3" />Pendiente</>}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">{item.importDate}</td>
              </tr>
            ))}
            {filteredInventory.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted-foreground">No se encontraron productos</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SourceBadge({ source }: { source: string }) {
  const sourceConfig: Record<string, { bg: string; text: string; label: string }> = {
    shopify: { bg: "bg-green-100", text: "text-green-700", label: "Shopify" },
    whatsapp: { bg: "bg-emerald-100", text: "text-emerald-700", label: "WhatsApp" },
    instagram: { bg: "bg-pink-100", text: "text-pink-700", label: "Instagram" },
    csv: { bg: "bg-gray-100", text: "text-gray-700", label: "CSV" },
  };
  const config = sourceConfig[source] || sourceConfig.csv;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 ${config.bg} ${config.text} rounded text-xs font-medium`}>
      {config.label}
    </span>
  );
}

// ── Offers Section ─────────────────────────────────────────────────────────

function OffersSection({ showToast }: { showToast: (msg: string) => void }) {
  const [offers, setOffers] = useState(initialOfferPerformance);
  const [showNewOfferModal, setShowNewOfferModal] = useState(false);
  const [editingOffer, setEditingOffer] = useState<(typeof initialOfferPerformance)[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "paused">("all");

  const filteredOffers = filterStatus === "all" ? offers : offers.filter((o) => o.status === filterStatus);

  const toggleOfferStatus = (id: number) => {
    const offer = offers.find((o) => o.id === id);
    setOffers((prev) => prev.map((o) => o.id === id ? { ...o, status: o.status === "active" ? "paused" : "active" } : o));
    showToast(`Oferta ${offer?.status === "active" ? "pausada" : "activada"}`);
  };

  const deleteOffer = (id: number) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    showToast("Oferta eliminada");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mis Ofertas</h1>
          <p className="text-muted-foreground">Gestioná tus promociones activas</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg overflow-hidden border border-border">
            {(["all", "active", "paused"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${filterStatus === status ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary"}`}
              >
                {status === "all" ? "Todas" : status === "active" ? "Activas" : "Pausadas"}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowNewOfferModal(true)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Nueva Oferta
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredOffers.map((offer) => (
          <div key={offer.id} className={`bg-card rounded-xl border overflow-hidden hover:shadow-md transition-all ${offer.status === "active" ? "border-border" : "border-border opacity-70"}`}>
            <div className="flex">
              <div className="relative">
                <img src={offer.image} alt={offer.name} className="w-32 h-32 object-cover" />
                {offer.status === "paused" && (
                  <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                    <span className="bg-card px-2 py-1 rounded text-xs font-medium">Pausada</span>
                  </div>
                )}
              </div>
              <div className="p-4 flex-1">
                <h3 className="font-semibold text-foreground mb-1 text-sm leading-tight">{offer.name}</h3>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg font-bold text-primary">{fmt(offer.price)}</span>
                  <span className="text-xs text-muted-foreground line-through">{fmt(offer.originalPrice)}</span>
                </div>
                <span className="text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded">
                  {offer.discount}% OFF
                </span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-2">
                  <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" />{offer.saved}</span>
                  <span className="flex items-center gap-1"><Navigation className="w-3 h-3" />{offer.routes}</span>
                  <span className="flex items-center gap-1 text-accent font-medium"><Zap className="w-3 h-3" />{offer.reservations} reservas</span>
                </div>
              </div>
            </div>
            <div className="px-4 py-3 bg-muted/50 flex items-center justify-between border-t border-border">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Hasta: {offer.expiresAt}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleOfferStatus(offer.id)}
                  className={`text-xs font-medium px-2 py-1 rounded transition-colors ${offer.status === "active" ? "text-yellow-600 hover:bg-yellow-50" : "text-green-600 hover:bg-green-50"}`}
                >
                  {offer.status === "active" ? "Pausar" : "Activar"}
                </button>
                <button onClick={() => setEditingOffer(offer)} className="text-primary hover:bg-primary/10 px-2 py-1 rounded transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => deleteOffer(offer.id)} className="text-red-500 hover:bg-red-50 px-2 py-1 rounded transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOffers.length === 0 && (
        <div className="text-center py-12 bg-card rounded-xl border border-border">
          <Tag className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No hay ofertas {filterStatus !== "all" ? filterStatus : ""}</p>
        </div>
      )}

      {(showNewOfferModal || editingOffer) && (
        <OfferModal
          offer={editingOffer}
          onClose={() => { setShowNewOfferModal(false); setEditingOffer(null); }}
          onSave={(offerData) => {
            if (editingOffer) {
              setOffers((prev) => prev.map((o) => o.id === editingOffer.id ? { ...o, ...offerData } : o));
              showToast("Oferta actualizada");
            } else {
              const newOffer = {
                id: Date.now(),
                ...offerData,
                saved: 0,
                routes: 0,
                whatsapp: 0,
                reservations: 0,
                status: "active" as const,
                expiresAt: "30 Jul 2025",
              };
              setOffers((prev) => [...prev, newOffer]);
              showToast("Nueva oferta creada");
            }
            setShowNewOfferModal(false);
            setEditingOffer(null);
          }}
        />
      )}
    </div>
  );
}

// ── Offer Modal ────────────────────────────────────────────────────────────

function OfferModal({
  offer,
  onClose,
  onSave,
}: {
  offer: (typeof initialOfferPerformance)[0] | null;
  onClose: () => void;
  onSave: (data: { name: string; price: number; originalPrice: number; discount: number; image: string; category: string }) => void;
}) {
  const [name, setName] = useState(offer?.name || "");
  const [originalPrice, setOriginalPrice] = useState(offer?.originalPrice || 0);
  const [discount, setDiscount] = useState(offer?.discount || 10);
  const [category, setCategory] = useState(offer?.category || "Camperas");
  const [sizeStocks, setSizeStocks] = useState([
    { size: "XS", stock: 0 },
    { size: "S", stock: 0 },
    { size: "M", stock: 0 },
    { size: "L", stock: 0 },
    { size: "XL", stock: 0 },
  ]);

  const price = originalPrice - (originalPrice * discount) / 100;

  const handleSubmit = () => {
    if (!name || !originalPrice) return;
    onSave({
      name,
      price: Math.round(price * 100) / 100,
      originalPrice,
      discount,
      category,
      image: offer?.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop",
    });
  };

  return (
    <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-foreground">{offer ? "Editar Oferta" : "Nueva Oferta"}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Nombre del Producto</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Campera de Cuero"
              className="w-full px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Categoría</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {["Camperas", "Zapatillas", "Vestidos", "Pantalones", "Camisetas", "Accesorios"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Precio Original (ARS)</label>
              <input
                type="number"
                value={originalPrice || ""}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                placeholder="0"
                className="w-full px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Descuento %</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                min={0}
                max={90}
                className="w-full px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {originalPrice > 0 && (
            <div className="bg-primary/10 rounded-lg p-3">
              <p className="text-sm text-muted-foreground">Precio final para el comprador:</p>
              <p className="text-2xl font-bold text-primary">{fmt(Math.round(price))}</p>
            </div>
          )}

          {/* Talles y Stock */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Talles y Stock Disponible</label>
            <div className="grid grid-cols-5 gap-2">
              {sizeStocks.map((s, i) => (
                <div key={s.size} className="text-center">
                  <p className="text-xs font-medium text-muted-foreground mb-1">{s.size}</p>
                  <input
                    type="number"
                    value={s.stock || ""}
                    onChange={(e) => {
                      const updated = [...sizeStocks];
                      updated[i] = { ...s, stock: Number(e.target.value) || 0 };
                      setSizeStocks(updated);
                    }}
                    min={0}
                    placeholder="0"
                    className="w-full px-1 py-2 bg-secondary rounded-lg text-sm text-center border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Imagen</label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Image className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Arrastrá o hacé clic para subir</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium transition-all active:scale-95">
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name || !originalPrice}
            className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50"
          >
            {offer ? "Guardar Cambios" : "Crear Oferta"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Profile Section ────────────────────────────────────────────────────────

function ProfileSection({ showToast }: { showToast: (msg: string) => void }) {
  const [storeName, setStoreName] = useState("URBAN STYLE CO.");
  const [category, setCategory] = useState("Moda Urbana");
  const [address, setAddress] = useState("Belgrano 357, Centro, Córdoba");
  const [phone, setPhone] = useState("+54 351 423 7890");
  const [email, setEmail] = useState("contacto@urbanstyle.com.ar");
  const [hasChanges, setHasChanges] = useState(false);

  const [schedules, setSchedules] = useState([
    { day: "Lunes — Viernes", open: "10:00", close: "21:00" },
    { day: "Sábado", open: "10:00", close: "14:00" },
    { day: "Domingo", open: "Cerrado", close: "" },
  ]);

  const handleFieldChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    setter(value);
    setHasChanges(true);
  };

  const handleSave = () => {
    showToast("Cambios guardados exitosamente");
    setHasChanges(false);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Perfil de Local</h1>
        <p className="text-muted-foreground">Información de tu tienda en Looksy</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-semibold mb-4 text-foreground">Información General</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Nombre del Local</label>
                <input type="text" value={storeName} onChange={(e) => handleFieldChange(setStoreName, e.target.value)} className="w-full mt-1 px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Categoría</label>
                <input type="text" value={category} onChange={(e) => handleFieldChange(setCategory, e.target.value)} className="w-full mt-1 px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="col-span-2">
                <label className="text-sm text-muted-foreground">Dirección</label>
                <input type="text" value={address} onChange={(e) => handleFieldChange(setAddress, e.target.value)} className="w-full mt-1 px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Teléfono</label>
                <input type="text" value={phone} onChange={(e) => handleFieldChange(setPhone, e.target.value)} className="w-full mt-1 px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Email</label>
                <input type="email" value={email} onChange={(e) => handleFieldChange(setEmail, e.target.value)} className="w-full mt-1 px-3 py-2 bg-secondary rounded-lg text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-semibold mb-4 text-foreground">Horarios de Atención</h3>
            <div className="space-y-3">
              {schedules.map((schedule, i) => (
                <div key={schedule.day} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-foreground">{schedule.day}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={schedule.open}
                      onChange={(e) => {
                        const s = [...schedules];
                        s[i] = { ...s[i], open: e.target.value };
                        setSchedules(s);
                        setHasChanges(true);
                      }}
                      className="w-20 px-2 py-1 bg-secondary rounded text-sm text-center border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {schedule.close && (
                      <>
                        <span className="text-muted-foreground">—</span>
                        <input
                          type="text"
                          value={schedule.close}
                          onChange={(e) => {
                            const s = [...schedules];
                            s[i] = { ...s[i], close: e.target.value };
                            setSchedules(s);
                            setHasChanges(true);
                          }}
                          className="w-20 px-2 py-1 bg-secondary rounded text-sm text-center border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border h-fit sticky top-6">
          <h3 className="font-semibold mb-4 text-foreground">Vista Previa</h3>
          <div className="bg-secondary rounded-xl p-4">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Store className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-bold text-center mb-1 text-foreground">{storeName}</h4>
            <div className="flex items-center justify-center gap-1 mb-2">
              <span className="text-accent text-sm">★★★★★</span>
              <span className="text-sm text-muted-foreground">4.8 (234)</span>
            </div>
            <p className="text-xs text-muted-foreground text-center mb-3">{address}</p>
            <div className="flex items-center justify-center gap-2 text-xs">
              <span className="px-2 py-1 bg-primary/10 text-primary rounded">12 ofertas</span>
              <span className="text-green-600 font-medium">Abierto</span>
            </div>
          </div>
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className="w-full mt-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {hasChanges ? "Guardar Cambios" : "Sin Cambios"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Metrics Section ────────────────────────────────────────────────────────

function MetricsSection() {
  const [selectedMetric, setSelectedMetric] = useState<"conversions" | "traffic">("conversions");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Métricas Detalladas</h1>
          <p className="text-muted-foreground">Análisis completo del rendimiento</p>
        </div>
        <div className="flex rounded-lg overflow-hidden border border-border">
          <button
            onClick={() => setSelectedMetric("conversions")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${selectedMetric === "conversions" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary"}`}
          >
            Conversiones
          </button>
          <button
            onClick={() => setSelectedMetric("traffic")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${selectedMetric === "traffic" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary"}`}
          >
            Tráfico
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Visitas Totales", value: "12.456", note: "+18% vs mes anterior" },
          { label: "Tasa de Conversión", value: "3.8%", note: "+0.5% vs mes anterior" },
          { label: "Tiempo Promedio", value: "2:34", note: "minutos en perfil" },
          { label: "Alcance Total", value: "45.2K", note: "+22% vs mes anterior" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            <span className="text-sm text-green-600">{stat.note}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-4 text-foreground">
            {selectedMetric === "conversions" ? "Embudo de Conversión" : "Métricas de Tráfico"}
          </h3>
          <div className="space-y-3">
            {(selectedMetric === "conversions"
              ? [
                  { stage: "Vieron la oferta", value: 12456, percent: 100 },
                  { stage: "Guardaron", value: 1248, percent: 10 },
                  { stage: "Pidieron dirección", value: 456, percent: 3.6 },
                  { stage: "Contactaron por WhatsApp", value: 234, percent: 1.9 },
                  { stage: "Realizaron una reserva", value: 20, percent: 0.16 },
                ]
              : [
                  { stage: "Visitas Únicas", value: 8234, percent: 66 },
                  { stage: "Visitas Recurrentes", value: 4222, percent: 34 },
                  { stage: "Usuarios Móviles", value: 9876, percent: 79 },
                  { stage: "Usuarios Desktop", value: 2580, percent: 21 },
                ]
            ).map((item) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-foreground">{item.stage}</span>
                  <span className="text-muted-foreground">{item.value.toLocaleString("es-AR")} ({item.percent}%)</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-4 text-foreground">Origen del Tráfico</h3>
          <div className="space-y-3">
            {[
              { source: "Búsqueda en mapa", value: 45, color: "bg-primary" },
              { source: "Feed personalizado", value: 30, color: "bg-accent" },
              { source: "Scanner de outfits (demo)", value: 15, color: "bg-chart-3" },
              { source: "Chat asistente", value: 10, color: "bg-chart-4" },
            ].map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-foreground">{item.source}</span>
                  <span className="text-muted-foreground">{item.value}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Integrations Section ───────────────────────────────────────────────────

function IntegrationsSection({ showToast }: { showToast: (msg: string) => void }) {
  const [integrations, setIntegrations] = useState([
    { name: "Google My Business", description: "Sincronizá tu perfil de Google Maps", connected: true, icon: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" },
    { name: "WhatsApp Business API", description: "Recibí mensajes directamente en tu número", connected: true, icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
    { name: "Shopify", description: "Importá productos automáticamente", connected: true, icon: "https://cdn.shopify.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-shopping-bag-full-color-66166b2e55d67988b56b4bd28b63c271e2b9713358cb723070a92bde17ad7571.svg" },
    { name: "Instagram Shopping", description: "Sincronizá tu catálogo de Instagram", connected: false, icon: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" },
    { name: "Google Analytics", description: "Métricas avanzadas de tu rendimiento", connected: false, icon: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" },
    { name: "Mailchimp", description: "Email marketing automatizado", connected: false, icon: "" },
  ]);

  const toggleIntegration = (name: string) => {
    setIntegrations((prev) => prev.map((i) => i.name === name ? { ...i, connected: !i.connected } : i));
    const integration = integrations.find((i) => i.name === name);
    showToast(integration?.connected ? `${name} desconectado` : `${name} conectado`);
  };

  const connectedCount = integrations.filter((i) => i.connected).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Integraciones</h1>
          <p className="text-muted-foreground">Conectá tus herramientas de negocio</p>
        </div>
        <div className="px-4 py-2 bg-primary/10 rounded-lg">
          <span className="text-primary font-medium">{connectedCount} de {integrations.length} conectadas</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {integrations.map((integration) => (
          <div key={integration.name} className={`bg-card rounded-xl p-4 border transition-all hover:shadow-md ${integration.connected ? "border-primary" : "border-border"} flex items-start gap-4`}>
            {integration.icon ? (
              <img src={integration.icon} alt={integration.name} className="w-10 h-10 object-contain" />
            ) : (
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Plug className="w-5 h-5 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{integration.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{integration.description}</p>
              {integration.connected ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <Check className="w-4 h-4" />Conectado
                  </span>
                  <button onClick={() => toggleIntegration(integration.name)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Desconectar
                  </button>
                </div>
              ) : (
                <button onClick={() => toggleIntegration(integration.name)} className="px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 transition-all active:scale-95">
                  <ExternalLink className="w-4 h-4" />
                  Conectar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
