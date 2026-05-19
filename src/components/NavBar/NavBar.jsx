import { Search, ShoppingCart } from "lucide-react";

export default function NavBar({
  search,
  cartCount,
  onSearchChange,
  onCartToggle,
}) {
  return (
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
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={onCartToggle}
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
  );
}
