function StatsPanel({ stats }) {
  const cards = [
    { label: "Total", value: stats?.total ?? 0 },
    { label: "Todo", value: stats?.status?.Todo ?? 0 },
    { label: "In Progress", value: stats?.status?.["In Progress"] ?? 0 },
    { label: "Done", value: stats?.status?.Done ?? 0 },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <div key={card.label} className="stat-card">
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </div>
      ))}
    </section>
  );
}

export default StatsPanel;