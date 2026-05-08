import React, { useMemo, useState } from "react";
import {
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";

const categories = ["All", "Audio", "Wearables", "Accessories", "Computing", "Home", "Gadgets"];

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Audio",
    price: 2999,
    description: "Noise-isolating over-ear headphones with rich bass and long battery life.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Wearables",
    price: 4999,
    description: "Track health, notifications and workouts with a polished touchscreen display.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    category: "Computing",
    price: 1499,
    description: "Precision optical sensor with customizable RGB lighting and extra buttons.",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Accessories",
    price: 1999,
    description: "Durable travel backpack with padded laptop compartment and USB charger port.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    category: "Audio",
    price: 2499,
    description: "Portable speaker with powerful sound and waterproof protection for outdoor use.",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7",
  },
  {
    id: 6,
    name: "Portable Charger",
    category: "Accessories",
    price: 999,
    description: "Compact power bank with USB-C fast charging and 20,000mAh capacity.",
    image: "https://images.unsplash.com/photo-1495344517868-8ebaf0a2044a",
  },
  {
    id: 7,
    name: "Fitness Tracker",
    category: "Wearables",
    price: 1799,
    description: "Lightweight tracker with sleep monitoring, step counting and heart rate alerts.",
    image: "https://images.unsplash.com/photo-1519861152858-8aa06fcaaf1f",
  },
  {
    id: 8,
    name: "Drone Camera",
    category: "Gadgets",
    price: 8999,
    description: "HD aerial drone with intelligent flight modes and 4K camera stabilization.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: 9,
    name: "Coffee Maker",
    category: "Home",
    price: 3399,
    description: "Automatic brewer with programmable timer and one-touch espresso options.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
  {
    id: 10,
    name: "Noise Cancelling Earbuds",
    category: "Audio",
    price: 2199,
    description: "True wireless earbuds with active noise cancellation and crisp sound.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
  },
  {
    id: 11,
    name: "Mechanical Keyboard",
    category: "Computing",
    price: 3199,
    description: "Tactile mechanical switches with customizable backlighting and wrist rest.",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1b",
  },
  {
    id: 12,
    name: "Smart Light Bulb",
    category: "Home",
    price: 799,
    description: "Voice-compatible smart bulb for ambient lighting and energy savings.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(normalizedSearch) ||
          product.description.toLowerCase().includes(normalizedSearch) ||
          product.category.toLowerCase().includes(normalizedSearch);

        const matchesCategory =
          activeCategory === "All" || product.category === activeCategory;

        return matchesSearch && matchesCategory;
      }),
    [normalizedSearch, activeCategory]
  );

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  const addToCart = (product) => {
    setCartOpen(true);
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((current) => current.filter((item) => item.id !== productId));
  };

  const toggleFavorite = (productId) => {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  };

  const clearCart = () => setCartItems([]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <nav className="bg-white shadow-sm px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-slate-900">ShopEasy</h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Browse products by search, category, and add them to your cart with quantity controls.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center bg-slate-100 px-4 py-2 rounded-2xl w-full sm:w-80">
              <Search className="text-slate-500" size={20} />
              <input
                type="text"
                placeholder="Search name, category or description"
                className="bg-transparent outline-none ml-3 w-full placeholder:text-slate-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={() => setCartOpen((open) => !open)}
              className="relative inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-sm hover:bg-blue-700 transition"
            >
              <ShoppingCart size={20} />
              <span>Cart</span>
              <span className="absolute -top-2 -right-2 bg-red-500 text-[11px] font-semibold text-white rounded-full px-2 py-1">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.length ? (
            filteredProducts.map((product) => {
              const isFavorite = favorites.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-[28px] bg-white shadow-sm transition duration-300 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={`${product.image}?auto=format&fit=crop&w=600&q=80`}
                      alt={product.name}
                      className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                      {product.category}
                    </span>
                  </div>

                  <div className="space-y-4 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-semibold text-slate-900">{product.name}</h2>
                        <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        className="rounded-full border border-slate-200 bg-white p-3 text-slate-500 transition hover:border-red-300 hover:text-red-500"
                        aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
                      >
                        <Heart fill={isFavorite ? "currentColor" : "none"} size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-2xl font-bold text-blue-600">₹{product.price}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
              <p className="text-xl font-semibold text-slate-900">No products match your search.</p>
              <p className="mt-2 text-sm text-slate-500">Try a different keyword or select another category.</p>
            </div>
          )}
        </div>
      </main>

      {cartOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm">
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Your Cart</h2>
                <p className="text-sm text-slate-500">{cartCount} item{cartCount !== 1 ? "s" : ""} in your cart</p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex h-[calc(100vh-220px)] flex-col gap-4 overflow-y-auto px-6 py-5">
              {cartItems.length ? (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={`${item.image}?auto=format&fit=crop&w=120&q=80`}
                        alt={item.name}
                        className="h-20 w-20 rounded-3xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-semibold text-slate-900">{item.name}</h3>
                            <p className="text-sm text-slate-500">₹{item.price} each</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-4">
                          <div className="flex items-center rounded-full bg-white border border-slate-200">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="h-10 w-10 rounded-full text-slate-600 transition hover:bg-slate-100"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-12 text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="h-10 w-10 rounded-full text-slate-600 transition hover:bg-slate-100"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-slate-900">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
                  <p className="font-semibold">Your cart is empty.</p>
                  <p className="mt-2 text-sm">Add a product to see it here.</p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 px-6 py-5">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{cartTotal}</span>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={clearCart}
                  disabled={!cartItems.length}
                  className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Clear Cart
                </button>
                <button
                  type="button"
                  disabled={!cartItems.length}
                  className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
