import ProductCard from "../ProductCard/ProductCard";
import EmptyState from "../EmptyState/EmptyState";

export default function ProductGrid({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.length ? (
        products.map((product) => {
          const isFavorite = favorites.includes(product.id);
          return (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
            />
          );
        })
      ) : (
        <EmptyState
          title="No products match your search."
          description="Try a different keyword or select another category."
        />
      )}
    </div>
  );
}
