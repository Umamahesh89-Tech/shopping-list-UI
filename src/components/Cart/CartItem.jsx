import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemoveFromCart,
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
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
              onClick={() => onRemoveFromCart(item.id)}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center rounded-full bg-white border border-slate-200">
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, -1)}
                className="h-10 w-10 rounded-full text-slate-600 transition hover:bg-slate-100"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center text-sm font-semibold text-slate-900">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, 1)}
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
  );
}
