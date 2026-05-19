export default function EmptyState({ title, description }) {
  return (
    <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
      <p className="text-xl font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}
