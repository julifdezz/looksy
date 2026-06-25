"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Home,
  Search,
  Camera,
  Heart,
  User,
  MapPin,
  Clock,
  Eye,
  Bookmark,
  Share2,
  Navigation,
  Star,
  Phone,
  MessageCircle,
  Mic,
  Image,
  Send,
  X,
  ChevronDown,
  Filter,
  Check,
  Bell,
  Settings,
  HelpCircle,
  History,
  Sparkles,
  ChevronRight,
  Zap,
} from "lucide-react";

// ── Helpers ────────────────────────────────────────────────────────────────

const formatARS = (amount: number) =>
  `$${amount.toLocaleString("es-AR")}`;

// ── Mock Data ──────────────────────────────────────────────────────────────

const mockProducts = [
  {
    id: 1,
    name: "Campera Biker de Cuero",
    originalPrice: 190000,
    offerPrice: 152000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    store: "URBAN STYLE CO.",
    storeId: 1,
    distance: "450m",
    address: "Belgrano 357",
    views: 743,
    saved: 128,
    expiresIn: "48hs",
    category: "Camperas",
    style: "Streetwear",
    stockUpdatedAt: "hace 45 min",
    sizes: [
      { size: "XS", stock: 0 },
      { size: "S", stock: 2 },
      { size: "M", stock: 5 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 1 },
    ],
  },
  {
    id: 2,
    name: "Zapatillas Air Max Classic",
    originalPrice: 160000,
    offerPrice: 120000,
    discount: 25,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    store: "FOOTWEAR PLAZA",
    storeId: 2,
    distance: "800m",
    address: "Av. Colón 1247",
    views: 1250,
    saved: 342,
    expiresIn: "24hs",
    category: "Zapatillas",
    style: "Deportivo",
    stockUpdatedAt: "hace 3hs",
    sizes: [
      { size: "36", stock: 0 },
      { size: "37", stock: 3 },
      { size: "38", stock: 5 },
      { size: "39", stock: 4 },
      { size: "40", stock: 2 },
      { size: "41", stock: 0 },
    ],
  },
  {
    id: 3,
    name: "Vestido Midi Floral",
    originalPrice: 80000,
    offerPrice: 56000,
    discount: 30,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    store: "MODA EXPRESS",
    storeId: 3,
    distance: "1.2km",
    address: "Obispo Trejo 85",
    views: 567,
    saved: 89,
    expiresIn: "72hs",
    category: "Vestidos",
    style: "Casual",
    stockUpdatedAt: "hoy 09:30",
    sizes: [
      { size: "S", stock: 1 },
      { size: "M", stock: 3 },
      { size: "L", stock: 2 },
      { size: "XL", stock: 0 },
    ],
  },
  {
    id: 4,
    name: "Jeans Slim Fit Premium",
    originalPrice: 90000,
    offerPrice: 63000,
    discount: 30,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
    store: "DENIM STORE",
    storeId: 4,
    distance: "650m",
    address: "Rivadavia 486",
    views: 891,
    saved: 201,
    expiresIn: "36hs",
    category: "Pantalones",
    style: "Casual",
    stockUpdatedAt: "hace 1hs",
    sizes: [
      { size: "26", stock: 0 },
      { size: "28", stock: 3 },
      { size: "30", stock: 5 },
      { size: "32", stock: 4 },
      { size: "34", stock: 1 },
      { size: "36", stock: 0 },
    ],
  },
];

const mockStores = [
  {
    id: 1,
    name: "URBAN STYLE CO.",
    rating: 4.8,
    reviews: 234,
    address: "Belgrano 357, Centro, Córdoba",
    hours: "10:00 - 21:00",
    phone: "+54 351 423 7890",
    offers: 12,
    lat: -31.4167,
    lng: -64.1833,
  },
  {
    id: 2,
    name: "FOOTWEAR PLAZA",
    rating: 4.6,
    reviews: 189,
    address: "Av. Colón 1247, Nueva Córdoba",
    hours: "10:00 - 20:00",
    phone: "+54 351 421 5678",
    offers: 8,
    lat: -31.4197,
    lng: -64.1803,
  },
  {
    id: 3,
    name: "MODA EXPRESS",
    rating: 4.5,
    reviews: 156,
    address: "Obispo Trejo 85, Güemes",
    hours: "09:00 - 21:00",
    phone: "+54 351 422 3456",
    offers: 15,
    lat: -31.4147,
    lng: -64.1803,
  },
  {
    id: 4,
    name: "DENIM STORE",
    rating: 4.7,
    reviews: 198,
    address: "Rivadavia 486, Centro, Córdoba",
    hours: "09:00 - 20:00",
    phone: "+54 351 425 9012",
    offers: 6,
    lat: -31.4187,
    lng: -64.1853,
  },
];

// ── Types ──────────────────────────────────────────────────────────────────

type TabType = "home" | "search" | "scanner" | "favorites" | "profile";
type Product = (typeof mockProducts)[0];
type Store = (typeof mockStores)[0];

interface ChatMessage {
  id: number;
  type: "user" | "bot";
  content: string;
  hasImage?: boolean;
  image?: string;
  product?: Product;
}

// ── Root Component ─────────────────────────────────────────────────────────

export function MobileApp() {
  const [authStep, setAuthStep] = useState<"login" | "register" | "app">("login");
  const [geoGranted, setGeoGranted] = useState(false);
  const [showGeoModal, setShowGeoModal] = useState(false);

  const handleAuthComplete = () => {
    setAuthStep("app");
    setShowGeoModal(true);
  };

  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [showChat, setShowChat] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState<Store>(mockStores[0]);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [savedProducts, setSavedProducts] = useState<number[]>([]);
  const [showStoreOffers, setShowStoreOffers] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reservationProduct, setReservationProduct] = useState<Product | null>(null);

  const toggleSaved = (id: number) => {
    setSavedProducts((prev) => {
      const isRemoving = prev.includes(id);
      showToast(isRemoving ? "Eliminado de favoritos" : "Guardado en favoritos");
      return isRemoving ? prev.filter((p) => p !== id) : [...prev, id];
    });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const handleStoreSelect = (store: Store) => {
    setSelectedStore(store);
    setShowStoreModal(true);
    setShowStoreOffers(false);
  };

  const storeProducts = mockProducts.filter((p) => p.storeId === selectedStore.id);

  return (
    <div className="flex justify-center items-start py-8 px-4">
      {/* Mobile Frame */}
      <div className="w-[375px] h-[812px] bg-card rounded-[40px] shadow-2xl overflow-hidden relative border-8 border-foreground/10">
        {/* Status Bar */}
        <div className="h-12 bg-card flex items-center justify-between px-6">
          <span className="text-sm font-medium">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 bg-foreground/80 rounded-sm" />
            <div className="w-4 h-2 bg-foreground/60 rounded-sm" />
            <div className="w-6 h-3 bg-foreground rounded-sm relative">
              <div className="absolute right-0.5 top-0.5 w-4 h-2 bg-primary rounded-sm" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className={`overflow-y-auto ${authStep === "app" ? "h-[calc(100%-7rem)]" : "h-[calc(100%-3rem)]"}`}>
          {authStep !== "app" ? (
            <AuthMobileScreen
              step={authStep}
              setStep={setAuthStep}
              onComplete={handleAuthComplete}
            />
          ) : (
            <>
              {activeTab === "home" && (
                <HomeTab
                  products={mockProducts}
                  savedProducts={savedProducts}
                  toggleSaved={toggleSaved}
                  onOpenChat={() => setShowChat(true)}
                  showToast={showToast}
                  onReserve={setReservationProduct}
                  geoGranted={geoGranted}
                />
              )}
              {activeTab === "search" && (
                <SearchTab
                  stores={mockStores}
                  products={mockProducts}
                  onStoreSelect={handleStoreSelect}
                  showAdvanced={showAdvancedSearch}
                  setShowAdvanced={setShowAdvancedSearch}
                  savedProducts={savedProducts}
                  toggleSaved={toggleSaved}
                />
              )}
              {activeTab === "scanner" && (
                <ScannerTab
                  products={mockProducts}
                  savedProducts={savedProducts}
                  toggleSaved={toggleSaved}
                  showToast={showToast}
                />
              )}
              {activeTab === "favorites" && (
                <FavoritesTab
                  products={mockProducts.filter((p) => savedProducts.includes(p.id))}
                  toggleSaved={toggleSaved}
                  showToast={showToast}
                  onNavigateToSearch={() => setActiveTab("search")}
                  onReserve={setReservationProduct}
                />
              )}
              {activeTab === "profile" && <ProfileTab showToast={showToast} />}
            </>
          )}
        </div>

        {/* Bottom Navigation — solo en modo app */}
        {authStep === "app" && (
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-around px-4">
            <NavItem icon={Home} label="Home" active={activeTab === "home"} onClick={() => setActiveTab("home")} badge={0} />
            <NavItem icon={Search} label="Buscar" active={activeTab === "search"} onClick={() => setActiveTab("search")} badge={0} />
            <NavItem icon={Camera} label="Escanear" active={activeTab === "scanner"} onClick={() => setActiveTab("scanner")} badge={0} />
            <NavItem icon={Heart} label="Favoritos" active={activeTab === "favorites"} onClick={() => setActiveTab("favorites")} badge={savedProducts.length} />
            <NavItem icon={User} label="Perfil" active={activeTab === "profile"} onClick={() => setActiveTab("profile")} badge={0} />
          </div>
        )}

        {/* Toast */}
        {toastMessage && (
          <div className="absolute bottom-20 left-4 right-4 bg-foreground text-background py-3 px-4 rounded-xl text-sm font-medium text-center animate-in fade-in slide-in-from-bottom-4 duration-200">
            {toastMessage}
          </div>
        )}

        {/* Geo Permission Modal */}
        {showGeoModal && (
          <GeoPermissionModal
            onGrant={() => { setGeoGranted(true); setShowGeoModal(false); showToast("Ubicación obtenida: Belgrano 357, Córdoba"); }}
            onDeny={() => setShowGeoModal(false)}
          />
        )}

        {/* Modals */}
        {showChat && (
          <ChatModal
            onClose={() => setShowChat(false)}
            toggleSaved={toggleSaved}
            savedProducts={savedProducts}
            showToast={showToast}
          />
        )}
        {showStoreModal && (
          <StoreModal
            store={selectedStore}
            storeProducts={storeProducts}
            showOffers={showStoreOffers}
            onViewOffers={() => setShowStoreOffers(true)}
            onClose={() => { setShowStoreModal(false); setShowStoreOffers(false); }}
            savedProducts={savedProducts}
            toggleSaved={toggleSaved}
            showToast={showToast}
          />
        )}
        {showAdvancedSearch && (
          <AdvancedSearchModal onClose={() => setShowAdvancedSearch(false)} showToast={showToast} />
        )}
        {reservationProduct && (
          <ReservationModal
            product={reservationProduct}
            onClose={() => setReservationProduct(null)}
            showToast={showToast}
          />
        )}
      </div>
    </div>
  );
}

// ── Nav Item ───────────────────────────────────────────────────────────────

function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  badge: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 relative ${active ? "text-primary" : "text-muted-foreground"}`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-[10px] font-medium">{label}</span>
      {badge > 0 && (
        <span className="absolute -top-0.5 right-0 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

// ── Home Tab ───────────────────────────────────────────────────────────────

function HomeTab({
  products,
  savedProducts,
  toggleSaved,
  onOpenChat,
  showToast,
  onReserve,
  geoGranted,
}: {
  products: typeof mockProducts;
  savedProducts: number[];
  toggleSaved: (id: number) => void;
  onOpenChat: () => void;
  showToast: (msg: string) => void;
  onReserve: (product: Product) => void;
  geoGranted: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["Todos", "Camperas", "Zapatillas", "Vestidos", "Pantalones"];

  const filteredProducts =
    selectedCategory && selectedCategory !== "Todos"
      ? products.filter((p) => p.category === selectedCategory)
      : products;

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Looksy</h1>
          <p className="text-sm text-muted-foreground">Ofertas cerca tuyo</p>
        </div>
        <button
          onClick={onOpenChat}
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/25 transition-transform active:scale-95"
        >
          <MessageCircle className="w-5 h-5 text-primary-foreground" />
        </button>
      </div>

      {/* Location Banner */}
      <div className="bg-primary/10 rounded-xl p-3 mb-4 flex items-center gap-3">
        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">
            {geoGranted ? "Belgrano 357, Centro · Córdoba" : "Centro, Córdoba"}
          </p>
          <p className="text-xs text-muted-foreground">
            {geoGranted ? `GPS activo · ${products.length} ofertas cerca tuyo` : `${products.length} ofertas activas en tu zona`}
          </p>
        </div>
        {geoGranted && (
          <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">GPS</span>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2 -mx-4 px-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat === "Todos" ? null : cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              (cat === "Todos" && !selectedCategory) || cat === selectedCategory
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Feed */}
      <div className="space-y-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isSaved={savedProducts.includes(product.id)}
            onToggleSaved={() => toggleSaved(product.id)}
            showToast={showToast}
            onReserve={() => onReserve(product)}
          />
        ))}
      </div>
    </div>
  );
}

// ── Product Card ───────────────────────────────────────────────────────────

function ProductCard({
  product,
  isSaved,
  onToggleSaved,
  showToast,
  onReserve,
}: {
  product: Product;
  isSaved: boolean;
  onToggleSaved: () => void;
  showToast: (msg: string) => void;
  onReserve: () => void;
}) {
  const availableSizes = product.sizes.filter((s) => s.stock > 0);

  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
      {/* Image */}
      <div className="relative h-48">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded-lg text-xs font-bold">
          {product.discount}% OFF
        </div>
        <div className="absolute top-3 right-3 bg-foreground/70 backdrop-blur-sm text-background px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Vence en {product.expiresIn}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-primary">{formatARS(product.offerPrice)}</span>
          <span className="text-sm text-muted-foreground line-through">{formatARS(product.originalPrice)}</span>
        </div>

        {/* Sizes */}
        <div className="mb-2">
          <div className="flex gap-1.5 flex-wrap">
            {product.sizes.map(({ size, stock }) => (
              <span
                key={size}
                className={`px-2 py-0.5 rounded-md text-xs font-medium border ${
                  stock > 0
                    ? stock <= 2
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-primary/30 bg-primary/10 text-primary"
                    : "border-border bg-secondary/40 text-muted-foreground line-through opacity-50"
                }`}
              >
                {size}
                {stock > 0 && stock <= 2 && <span className="ml-0.5">!</span>}
              </span>
            ))}
          </div>
          {availableSizes.length === 0 && (
            <p className="text-xs text-accent mt-1 font-medium">Sin stock disponible</p>
          )}
        </div>

        {/* Stock timestamp — clave para la confianza del usuario */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
          <Clock className="w-3 h-3 text-primary/60" />
          <span>Stock actualizado {product.stockUpdatedAt}</span>
        </div>

        {/* Store Info */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span>
            <strong className="text-foreground">{product.store}</strong> · {product.distance}
          </span>
        </div>

        {/* Social Proof */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {product.views.toLocaleString("es-AR")} vieron esto
          </span>
          <span className="flex items-center gap-1">
            <Bookmark className="w-3 h-3" />
            {product.saved} lo guardaron
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSaved}
            className={`flex-1 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
              isSaved ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
            {isSaved ? "Guardado" : "Guardar"}
          </button>
          <button
            onClick={onReserve}
            disabled={availableSizes.length === 0}
            className="flex-1 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-medium flex items-center justify-center gap-1.5 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Zap className="w-4 h-4" />
            Reservar
          </button>
          <button
            onClick={() => showToast("Enlace copiado al portapapeles")}
            className="py-2 px-3 rounded-xl bg-secondary text-secondary-foreground transition-all active:scale-95"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => showToast("Abriendo navegación...")}
            className="py-2 px-3 rounded-xl bg-primary text-primary-foreground transition-all active:scale-95"
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Search Tab ─────────────────────────────────────────────────────────────

function SearchTab({
  stores,
  products,
  onStoreSelect,
  setShowAdvanced,
}: {
  stores: typeof mockStores;
  products: typeof mockProducts;
  onStoreSelect: (store: Store) => void;
  showAdvanced: boolean;
  setShowAdvanced: (v: boolean) => void;
  savedProducts: number[];
  toggleSaved: (id: number) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeChips, setActiveChips] = useState<string[]>([]);

  const chips = ["A menos de 1km", "Zapatillas", "Streetwear", "Ofertas Hoy"];

  const toggleChip = (chip: string) => {
    setActiveChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const filteredStores = useMemo(() => {
    let result = stores;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) => s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q)
      );
    }
    return result;
  }, [stores, searchQuery]);

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar tiendas, productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => setShowAdvanced(true)}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-primary"
          >
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {chips.map((chip) => (
            <button
              key={chip}
              onClick={() => toggleChip(chip)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeChips.includes(chip)
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Map Mock */}
      <div className="flex-1 relative bg-secondary/50 mx-4 rounded-2xl overflow-hidden mb-4 min-h-[200px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="absolute top-1/4 left-1/3 w-24 h-24 bg-primary/30 rounded-full blur-xl" />
          <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-accent/30 rounded-full blur-xl" />
          <div className="absolute bottom-1/3 left-1/2 w-16 h-16 bg-primary/20 rounded-full blur-xl" />

          {filteredStores.map((store, i) => (
            <button
              key={store.id}
              onClick={() => onStoreSelect(store)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110 active:scale-95"
              style={{ top: `${28 + i * 18}%`, left: `${22 + i * 22}%` }}
            >
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-card px-2 py-1 rounded text-[10px] font-medium whitespace-nowrap shadow-md border border-border">
                {store.offers} ofertas
              </div>
            </button>
          ))}

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500/30 rounded-full animate-ping" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 bg-card/95 p-2 rounded-lg text-xs shadow-md">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-primary/50 rounded-full" />
            <span>Alta concentración</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary/20 rounded-full" />
            <span>Media concentración</span>
          </div>
        </div>

        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-card/95 px-3 py-1.5 rounded-full text-xs font-medium shadow-md">
          Tocá un marcador para ver ofertas
        </div>
      </div>

      {/* Store List */}
      <div className="px-4 pb-4">
        <h3 className="text-sm font-semibold mb-2">
          Tiendas Cercanas ({filteredStores.length})
        </h3>
        <div className="space-y-2">
          {filteredStores.map((store) => (
            <button
              key={store.id}
              onClick={() => onStoreSelect(store)}
              className="w-full p-3 bg-secondary rounded-xl flex items-center gap-3 text-left transition-all hover:bg-secondary/80 active:scale-[0.98]"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">{store.name}</p>
                <p className="text-xs text-muted-foreground">{store.offers} ofertas activas</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="w-3 h-3 fill-accent text-accent" />
                {store.rating}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Scanner Tab ────────────────────────────────────────────────────────────

function ScannerTab({
  products,
  savedProducts,
  toggleSaved,
  showToast,
}: {
  products: typeof mockProducts;
  savedProducts: number[];
  toggleSaved: (id: number) => void;
  showToast: (msg: string) => void;
}) {
  const [scanning, setScanning] = useState(true);
  const [detectedProducts, setDetectedProducts] = useState<typeof mockProducts>([]);

  const startScan = () => {
    setScanning(true);
    setDetectedProducts([]);
    setTimeout(() => {
      setDetectedProducts(products.slice(0, 2));
      setScanning(false);
      showToast("2 productos similares encontrados");
    }, 2000);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      setDetectedProducts(products.slice(0, 2));
      setScanning(false);
    }, 2000);
    return () => clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="h-full relative">
      <div className="absolute inset-0 bg-foreground/90">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop"
          alt="Street fashion"
          className="w-full h-full object-cover opacity-80"
        />

        {scanning && (
          <>
            <div className="absolute top-20 left-8 w-16 h-16 border-t-2 border-l-2 border-primary" />
            <div className="absolute top-20 right-8 w-16 h-16 border-t-2 border-r-2 border-primary" />
            <div className="absolute bottom-48 left-8 w-16 h-16 border-b-2 border-l-2 border-primary" />
            <div className="absolute bottom-48 right-8 w-16 h-16 border-b-2 border-r-2 border-primary" />
            <div className="absolute top-20 left-8 right-8 h-0.5 bg-primary animate-pulse" />
            <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-primary/80 px-3 py-1 rounded-lg">
              <p className="text-primary-foreground text-xs font-medium flex items-center gap-2">
                <Zap className="w-3 h-3 animate-pulse" />
                CAMPERA — Detectada
              </p>
              <p className="text-primary-foreground/80 text-[10px]">Buscando ofertas similares...</p>
            </div>
          </>
        )}

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="w-10" />
          <div className="px-4 py-2 bg-card/20 backdrop-blur rounded-full">
            <p className="text-card text-xs font-medium">
              {scanning ? "Simulando escaneo..." : "Simulación completa"}
            </p>
          </div>
          <button
            onClick={startScan}
            className="w-10 h-10 bg-card/20 backdrop-blur rounded-full flex items-center justify-center transition-transform active:scale-95"
          >
            <Camera className="w-5 h-5 text-card" />
          </button>
        </div>

        {!scanning && detectedProducts.length > 0 && (
          <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-green-500 px-3 py-1 rounded-lg flex items-center gap-2">
            <Check className="w-4 h-4 text-white" />
            <p className="text-white text-xs font-medium">
              {detectedProducts.length} productos encontrados
            </p>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl p-4 max-h-[45%] overflow-y-auto">
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold text-foreground">
              {scanning ? "Buscando..." : "Productos similares cercanos"}
            </h3>
            <p className="text-xs text-muted-foreground">Función demo — visión por IA próximamente</p>
          </div>
          {!scanning && (
            <button onClick={startScan} className="text-xs text-primary font-medium">
              Nueva simulación
            </button>
          )}
        </div>
        {scanning ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-3">
            {detectedProducts.map((product) => {
              const isSaved = savedProducts.includes(product.id);
              return (
                <div key={product.id} className="flex gap-3 bg-secondary p-3 rounded-xl">
                  <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {product.store} · {product.distance}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold text-primary">{formatARS(product.offerPrice)}</span>
                      <span className="text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded">
                        {product.discount}% OFF
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSaved(product.id)}
                    className={`self-center w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95 ${isSaved ? "bg-primary" : "bg-primary/10"}`}
                  >
                    <Heart className={`w-5 h-5 ${isSaved ? "text-primary-foreground fill-current" : "text-primary"}`} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Favorites Tab ──────────────────────────────────────────────────────────

function FavoritesTab({
  products,
  toggleSaved,
  showToast,
  onNavigateToSearch,
  onReserve,
}: {
  products: typeof mockProducts;
  toggleSaved: (id: number) => void;
  showToast: (msg: string) => void;
  onNavigateToSearch: () => void;
  onReserve: (product: Product) => void;
}) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4 text-foreground">Mis Favoritos</h1>
      {products.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground font-medium mb-1">No tenés productos guardados</p>
          <p className="text-sm text-muted-foreground mb-4">Explorá ofertas y guardá tus favoritas</p>
          <button
            onClick={onNavigateToSearch}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium transition-all active:scale-95"
          >
            Explorar Ofertas
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-4">
            {products.length} producto{products.length > 1 ? "s" : ""} guardado{products.length > 1 ? "s" : ""}
          </p>
          <div className="space-y-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={true}
                onToggleSaved={() => toggleSaved(product.id)}
                showToast={showToast}
                onReserve={() => onReserve(product)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Profile Tab ────────────────────────────────────────────────────────────

function ProfileTab({ showToast }: { showToast: (msg: string) => void }) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const menuItems = [
    { label: "Historial de Búsquedas", icon: History, content: "Campera cuero, Zapatillas Nike, Vestido verano" },
    { label: "Notificaciones", icon: Bell, content: "Nuevas ofertas, Precios bajos, Tiendas favoritas" },
    { label: "Preferencias de Estilo", icon: Sparkles, content: "Streetwear, Casual, Minimalista" },
    { label: "Configuración", icon: Settings, content: "Idioma, Privacidad, Cuenta" },
    { label: "Ayuda y Soporte", icon: HelpCircle, content: "FAQ, Contacto, Reportar" },
  ];

  return (
    <div className="p-4">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-lg text-foreground">Valentina García</h2>
          <p className="text-sm text-muted-foreground">nueva.cordoba</p>
        </div>
        <button
          onClick={() => showToast("Editar perfil próximamente")}
          className="ml-auto p-2 bg-secondary rounded-lg"
        >
          <Settings className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-secondary rounded-xl">
          <p className="text-2xl font-bold text-primary">12</p>
          <p className="text-xs text-muted-foreground">Guardados</p>
        </div>
        <div className="text-center p-4 bg-secondary rounded-xl">
          <p className="text-2xl font-bold text-primary">5</p>
          <p className="text-xs text-muted-foreground">Tiendas</p>
        </div>
        <div className="text-center p-4 bg-secondary rounded-xl">
          <p className="text-2xl font-bold text-primary">23</p>
          <p className="text-xs text-muted-foreground">Visitas</p>
        </div>
      </div>

      <div className="space-y-2">
        {menuItems.map((item) => (
          <div key={item.label} className="bg-secondary rounded-xl overflow-hidden">
            <button
              onClick={() => setExpandedItem(expandedItem === item.label ? null : item.label)}
              className="w-full p-4 text-left font-medium flex items-center justify-between text-foreground"
            >
              <span className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                {item.label}
              </span>
              <ChevronRight
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedItem === item.label ? "rotate-90" : ""
                }`}
              />
            </button>
            {expandedItem === item.label && (
              <div className="px-4 pb-4 pt-3 text-sm text-muted-foreground border-t border-border/50">
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Chat Modal ─────────────────────────────────────────────────────────────

function ChatModal({
  onClose,
  toggleSaved,
  savedProducts,
  showToast,
}: {
  onClose: () => void;
  toggleSaved: (id: number) => void;
  savedProducts: number[];
  showToast: (msg: string) => void;
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      type: "bot",
      content:
        "¡Hola! Soy tu asistente de moda. Podés escribirme o enviarme una foto y te ayudo a encontrar ofertas cercanas en Córdoba.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMessage: ChatMessage = { id: Date.now(), type: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: `¡Encontré algo perfecto! Esta ${mockProducts[0].name} en ${mockProducts[0].store} está a solo ${mockProducts[0].distance} en Centro Córdoba, con un ${mockProducts[0].discount}% de descuento.`,
        product: mockProducts[0],
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleImageUpload = () => {
    const userMessage: ChatMessage = {
      id: Date.now(),
      type: "user",
      content: "Busco algo similar a esto",
      hasImage: true,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop",
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: `¡Excelente elección! Encontré una campera biker muy similar en URBAN STYLE CO. a solo 450m de vos, con 20% de descuento.`,
        product: mockProducts[0],
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="absolute inset-0 bg-card z-50 flex flex-col">
      <div className="p-4 border-b border-border flex items-center gap-3">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center transition-all active:scale-95">
          <X className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h2 className="font-semibold text-foreground">Looksy Chat</h2>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Asistente de moda
          </p>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] ${
                msg.type === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              } rounded-2xl p-3`}
            >
              {msg.hasImage && msg.image && (
                <img src={msg.image} alt="Uploaded" className="w-full h-32 object-cover rounded-lg mb-2" />
              )}
              <p className="text-sm">{msg.content}</p>
              {msg.product && (
                <div className="mt-3 bg-card rounded-xl p-3">
                  <div className="flex gap-3">
                    <img src={msg.product.image} alt={msg.product.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-sm text-foreground">{msg.product.name}</p>
                      <p className="text-xs text-muted-foreground">{msg.product.store}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-bold text-primary">{formatARS(msg.product.offerPrice)}</span>
                        <span className="text-xs bg-accent text-accent-foreground px-1 rounded">
                          {msg.product.discount}% OFF
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => toggleSaved(msg.product!.id)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all active:scale-95 ${
                        savedProducts.includes(msg.product!.id)
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${savedProducts.includes(msg.product!.id) ? "fill-current" : ""}`} />
                      {savedProducts.includes(msg.product!.id) ? "Guardado" : "Guardar"}
                    </button>
                    <button
                      onClick={() => showToast("Abriendo mapa...")}
                      className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium transition-all active:scale-95"
                    >
                      Ver en Mapa
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-secondary rounded-2xl p-3 flex items-center gap-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <button onClick={handleImageUpload} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center transition-all active:scale-95">
            <Image className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center transition-all active:scale-95">
            <Mic className="w-5 h-5 text-muted-foreground" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Escribí tu mensaje..."
            className="flex-1 py-2 px-4 bg-secondary rounded-full text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-all active:scale-95 disabled:opacity-50"
          >
            <Send className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Store Modal ────────────────────────────────────────────────────────────

function StoreModal({
  store,
  storeProducts,
  showOffers,
  onViewOffers,
  onClose,
  savedProducts,
  toggleSaved,
  showToast,
}: {
  store: Store;
  storeProducts: typeof mockProducts;
  showOffers: boolean;
  onViewOffers: () => void;
  onClose: () => void;
  savedProducts: number[];
  toggleSaved: (id: number) => void;
  showToast: (msg: string) => void;
}) {
  return (
    <div className="absolute inset-0 bg-foreground/50 z-50 flex items-end">
      <div className="bg-card w-full rounded-t-3xl p-4 max-h-[80%] overflow-y-auto">
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-4" />

        {!showOffers ? (
          <>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-bold text-lg text-foreground">{store.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-medium text-foreground">{store.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({store.reviews} reseñas)</span>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{store.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Hoy: {store.hours}</span>
                <span className="text-green-600 font-medium bg-green-500/10 px-2 py-0.5 rounded-full text-xs">
                  Abierto
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{store.phone}</span>
              </div>
            </div>

            <div className="flex gap-3 mb-4">
              <button
                onClick={() => showToast("Llamando a " + store.phone)}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Phone className="w-5 h-5" />
                Llamar
              </button>
              <button
                onClick={() => showToast("Abriendo navegación a " + store.name)}
                className="flex-1 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Navigation className="w-5 h-5" />
                Cómo llegar
              </button>
            </div>

            <button
              onClick={onViewOffers}
              className="w-full py-3 bg-accent text-accent-foreground rounded-xl font-medium transition-all active:scale-95"
            >
              Ver {store.offers} Promociones Activas
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <div>
                <button onClick={onViewOffers} className="text-sm text-primary font-medium mb-1">
                  ← Volver
                </button>
                <h2 className="font-bold text-lg text-foreground">Ofertas de {store.name}</h2>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>

            {storeProducts.length > 0 ? (
              <div className="space-y-3">
                {storeProducts.map((product) => {
                  const isSaved = savedProducts.includes(product.id);
                  return (
                    <div key={product.id} className="flex gap-3 bg-secondary p-3 rounded-xl">
                      <img src={product.image} alt={product.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm text-foreground">{product.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm font-bold text-primary">{formatARS(product.offerPrice)}</span>
                              <span className="text-xs text-muted-foreground line-through">{formatARS(product.originalPrice)}</span>
                            </div>
                            <span className="text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded mt-1 inline-block">
                              {product.discount}% OFF
                            </span>
                          </div>
                          <button
                            onClick={() => toggleSaved(product.id)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 ${isSaved ? "bg-primary" : "bg-primary/10"}`}
                          >
                            <Heart className={`w-4 h-4 ${isSaved ? "text-primary-foreground fill-current" : "text-primary"}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No hay ofertas disponibles en este momento</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Advanced Search Modal ──────────────────────────────────────────────────

function AdvancedSearchModal({
  onClose,
  showToast,
}: {
  onClose: () => void;
  showToast: (msg: string) => void;
}) {
  const [distance, setDistance] = useState(5);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(300000);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  const types = ["Camperas", "Camisetas", "Pantalones", "Vestidos", "Zapatillas", "Accesorios"];
  const styles = ["Casual", "Streetwear", "Formal", "Deportivo", "Bohemio"];

  const toggleType = (type: string) =>
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]));

  const toggleStyle = (style: string) =>
    setSelectedStyles((prev) => (prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]));

  const applyFilters = () => {
    const count = selectedTypes.length + selectedStyles.length + (distance !== 5 ? 1 : 0);
    showToast(`${count || 1} filtro${count !== 1 ? "s" : ""} aplicado${count !== 1 ? "s" : ""}`);
    onClose();
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedStyles([]);
    setDistance(5);
    setPriceMin(0);
    setPriceMax(300000);
    showToast("Filtros eliminados");
  };

  return (
    <div className="absolute inset-0 bg-foreground/50 z-50 flex items-end">
      <div className="bg-card w-full rounded-t-3xl p-4 max-h-[85%] overflow-y-auto">
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-4" />

        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg text-foreground">Búsqueda Avanzada</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <X className="w-4 h-4 text-foreground" />
          </button>
        </div>

        <div className="mb-6">
          <label className="text-sm font-medium mb-2 block text-foreground">Tipo de Ropa</label>
          <div className="flex flex-wrap gap-2">
            {types.map((tipo) => (
              <button
                key={tipo}
                onClick={() => toggleType(tipo)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedTypes.includes(tipo) ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}
              >
                {tipo}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-sm font-medium mb-2 block text-foreground">Estilo</label>
          <div className="flex flex-wrap gap-2">
            {styles.map((estilo) => (
              <button
                key={estilo}
                onClick={() => toggleStyle(estilo)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedStyles.includes(estilo) ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}
              >
                {estilo}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-sm font-medium mb-2 block text-foreground">
            Radio de Búsqueda: {distance}km
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>1km</span>
            <span>20km</span>
          </div>
        </div>

        <div className="mb-6">
          <label className="text-sm font-medium mb-2 block text-foreground">
            Rango de Precios: {formatARS(priceMin)} — {formatARS(priceMax)}
          </label>
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              className="w-full py-2 px-3 bg-secondary rounded-lg text-sm border-0"
              placeholder="Mín"
            />
            <span className="text-muted-foreground">—</span>
            <input
              type="number"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full py-2 px-3 bg-secondary rounded-lg text-sm border-0"
              placeholder="Máx"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={clearFilters} className="flex-1 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium transition-all active:scale-95">
            Limpiar
          </button>
          <button onClick={applyFilters} className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-medium transition-all active:scale-95">
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Reservation Modal ──────────────────────────────────────────────────────

function ReservationModal({
  product,
  onClose,
  showToast,
}: {
  product: Product;
  onClose: () => void;
  showToast: (msg: string) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [step, setStep] = useState<"select" | "payment" | "confirmed">("select");
  const [secondsLeft, setSecondsLeft] = useState(3 * 60 * 60);

  useEffect(() => {
    if (step !== "confirmed") return;
    const id = setInterval(() => setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [step]);

  const formatCountdown = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const availableSizes = product.sizes.filter((s) => s.stock > 0);
  const depositAmount = Math.round(product.offerPrice * 0.2);
  const remainingAmount = product.offerPrice - depositAmount;

  return (
    <div className="absolute inset-0 bg-foreground/60 z-50 flex items-end">
      <div className="bg-card w-full rounded-t-3xl p-4 max-h-[92%] overflow-y-auto">
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-4" />

        {/* ── Step: confirmed ── */}
        {step === "confirmed" && (
          <div className="text-center py-6 px-2">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold mb-1 text-foreground">¡Reserva Confirmada!</h2>
            <p className="text-sm text-muted-foreground mb-1">
              {product.name} · Talle {selectedSize}
            </p>
            <p className="text-sm text-muted-foreground mb-5">
              Seña de <strong className="text-foreground">{formatARS(depositAmount)}</strong> procesada.
            </p>

            <div className="bg-accent/10 rounded-2xl p-4 mb-5 border border-accent/20">
              <p className="text-xs font-semibold text-accent mb-1 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Reserva Express · Vence en
              </p>
              <p className="text-3xl font-bold text-accent font-mono tracking-widest">{formatCountdown(secondsLeft)}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Si no retirás antes, el talle vuelve al stock automáticamente
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-3 mb-5 text-left">
              <p className="text-xs text-muted-foreground mb-1">Presentate en</p>
              <p className="font-semibold text-sm text-foreground">{product.store}</p>
              <p className="text-xs text-muted-foreground">{product.address}</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-primary text-primary-foreground rounded-2xl font-semibold transition-all active:scale-95"
            >
              Entendido
            </button>
          </div>
        )}

        {/* ── Step: payment ── */}
        {step === "payment" && (
          <>
            <div className="flex items-center justify-between mb-5">
              <button onClick={() => setStep("select")} className="text-sm text-primary font-medium">
                ← Volver
              </button>
              <h2 className="font-bold text-foreground">Confirmar Seña</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Summary */}
            <div className="bg-secondary rounded-2xl p-3 flex gap-3 mb-4">
              <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-sm text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.store} · Talle {selectedSize}</p>
                <p className="text-base font-bold text-primary mt-1">{formatARS(product.offerPrice)}</p>
              </div>
            </div>

            {/* Seña breakdown */}
            <div className="bg-primary/10 rounded-2xl p-4 mb-4 border border-primary/20">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-medium text-foreground">Seña (20%)</p>
                <p className="text-lg font-bold text-primary">{formatARS(depositAmount)}</p>
              </div>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>Saldo a pagar en el local</span>
                <span>{formatARS(remainingAmount)}</span>
              </div>
            </div>

            {/* Fake card — labelled clearly as demo */}
            <div className="space-y-3 mb-4">
              <p className="text-sm font-medium text-foreground">Datos de pago (demo)</p>
              <div className="w-full px-3 py-2.5 bg-secondary rounded-xl text-sm text-muted-foreground">
                **** **** **** 4242
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="px-3 py-2.5 bg-secondary rounded-xl text-sm text-muted-foreground">12/27</div>
                <div className="px-3 py-2.5 bg-secondary rounded-xl text-sm text-muted-foreground">CVV: •••</div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                🔒 El pago ocurre dentro de Looksy, nunca por link externo
              </p>
            </div>

            <div className="bg-accent/10 rounded-xl p-3 mb-4 flex items-start gap-2">
              <Zap className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-xs text-accent">
                Reserva Express: si no retirás en 3hs, el talle vuelve al stock automáticamente. Sin penalidad.
              </p>
            </div>

            <button
              onClick={() => {
                setStep("confirmed");
                showToast("¡Reserva confirmada!");
              }}
              className="w-full py-3.5 bg-accent text-accent-foreground rounded-2xl font-bold text-base transition-all active:scale-95"
            >
              Confirmar seña — {formatARS(depositAmount)}
            </button>
          </>
        )}

        {/* ── Step: select size ── */}
        {step === "select" && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-foreground">Reservar Prenda</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Product preview */}
            <div className="flex gap-3 bg-secondary rounded-2xl p-3 mb-5">
              <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-sm text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground mb-1">{product.store}</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary">{formatARS(product.offerPrice)}</span>
                  <span className="text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded">
                    {product.discount}% OFF
                  </span>
                </div>
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-5">
              <p className="text-sm font-medium text-foreground mb-3">Elegí tu talle</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(({ size, stock }) => (
                  <button
                    key={size}
                    disabled={stock === 0}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-12 px-3 rounded-xl text-sm font-medium border-2 transition-all ${
                      stock === 0
                        ? "border-border text-muted-foreground opacity-35 cursor-not-allowed line-through"
                        : selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-secondary text-foreground hover:border-primary/50"
                    }`}
                  >
                    {size}
                    {stock > 0 && stock <= 2 && (
                      <span className="block text-[9px] leading-none text-accent mt-0.5">¡Último!</span>
                    )}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p className="text-xs text-primary font-medium mt-2">Talle {selectedSize} seleccionado</p>
              )}
            </div>

            {/* Deposit preview */}
            <div className="bg-primary/10 rounded-2xl p-4 mb-5 border border-primary/20">
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm text-foreground font-medium">Seña para reservar (20%)</p>
                <p className="font-bold text-primary text-lg">{formatARS(depositAmount)}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Pagás el saldo ({formatARS(remainingAmount)}) cuando retirás en el local
              </p>
            </div>

            <button
              onClick={() => setStep("payment")}
              disabled={!selectedSize}
              className="w-full py-3.5 bg-accent text-accent-foreground rounded-2xl font-bold text-base transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {selectedSize ? `Reservar talle ${selectedSize} — ${formatARS(depositAmount)}` : "Seleccioná un talle"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── Auth Mobile Screen ─────────────────────────────────────────────────────

function AuthMobileScreen({
  step,
  setStep,
  onComplete,
}: {
  step: "login" | "register";
  setStep: (s: "login" | "register") => void;
  onComplete: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onComplete();
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full bg-background px-6 py-8">
      {/* Logo */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-1">Looksy</h1>
          <p className="text-sm text-muted-foreground">Ofertas de moda a tu alrededor</p>
        </div>

        {/* Tab switcher */}
        <div className="flex rounded-xl bg-secondary p-1 mb-5">
          <button
            onClick={() => setStep("login")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              step === "login" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
            }`}
          >
            Ingresar
          </button>
          <button
            onClick={() => setStep("register")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              step === "register" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
            }`}
          >
            Registrarse
          </button>
        </div>

        <div className="space-y-3">
          {step === "register" && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre completo"
              className="w-full px-4 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="tu@email.com"
            className="w-full px-4 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Contraseña"
            className="w-full px-4 py-3 bg-secondary rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!email || !password || loading}
          className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold mt-4 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}
          {loading ? "Ingresando..." : step === "login" ? "Ingresar" : "Crear Cuenta"}
        </button>

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-secondary text-foreground rounded-xl font-medium mt-3 flex items-center justify-center gap-3 transition-all active:scale-95 border border-border"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continuar con Google
        </button>

        {step === "login" && (
          <button className="w-full text-center text-sm text-primary mt-3 py-1">
            ¿Olvidaste tu contraseña?
          </button>
        )}

        <p className="text-xs text-muted-foreground text-center mt-5 bg-secondary rounded-lg p-2.5">
          Demo: ingresá con cualquier email y contraseña
        </p>
      </div>
    </div>
  );
}

// ── Geo Permission Modal ───────────────────────────────────────────────────

function GeoPermissionModal({
  onGrant,
  onDeny,
}: {
  onGrant: () => void;
  onDeny: () => void;
}) {
  return (
    <div className="absolute inset-0 bg-foreground/60 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl p-6 w-full">
        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-7 h-7 text-primary" />
        </div>
        <h3 className="font-bold text-base text-center text-foreground mb-2">
          Looksy quiere acceder a tu ubicación
        </h3>
        <p className="text-sm text-muted-foreground text-center mb-6 leading-snug">
          La usamos para mostrarte ofertas en las tiendas más cercanas a vos
        </p>
        <div className="space-y-2">
          <button
            onClick={onGrant}
            className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium transition-all active:scale-95"
          >
            Permitir mientras uso la app
          </button>
          <button
            onClick={onDeny}
            className="w-full py-3 bg-secondary text-secondary-foreground rounded-xl font-medium transition-all active:scale-95"
          >
            No permitir
          </button>
        </div>
      </div>
    </div>
  );
}
