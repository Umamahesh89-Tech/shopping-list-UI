import { Heart } from "lucide-react";

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-sm transition duration-300 hover:shadow-xl">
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
            onClick={() => onToggleFavorite(product.id)}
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
            onClick={() => onAddToCart(product)}
            className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
