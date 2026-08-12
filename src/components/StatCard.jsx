function StatCard({ title, value, sub }) {
  return (
    <div className="bg-panel border border-border rounded-2xl p-5 shadow-soft">
      <p className="text-sm text-muted">{title}</p>
      <h3 className="text-2xl font-semibold mt-2 text-text">{value}</h3>
      <p className="text-xs text-muted mt-2">{sub}</p>
    </div>
  );
}

export default StatCard;