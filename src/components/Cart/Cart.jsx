import { X } from "lucide-react";
import CartItem from "./CartItem";

export default function Cart({
  isOpen,
  cartItems,
  cartCount,
  cartTotal,
  onClose,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm">
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Your Cart</h2>
            <p className="text-sm text-slate-500">
              {cartCount} item{cartCount !== 1 ? "s" : ""} in your cart
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex h-[calc(100vh-220px)] flex-col gap-4 overflow-y-auto px-6 py-5">
          {cartItems.length ? (
            cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveFromCart={onRemoveFromCart}
              />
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
              onClick={onClearCart}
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
  );
}
