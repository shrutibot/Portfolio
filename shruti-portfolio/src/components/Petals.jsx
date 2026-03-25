import './Petals.css';

export default function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${6 + Math.random() * 8}px`,
    duration: `${10 + Math.random() * 14}s`,
    delay: `${-Math.random() * 14}s`,
    dx: `${(Math.random() - 0.5) * 80}px`,
  }));

  return (
    <div className="petals-wrap">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            '--ps': p.size,
            '--pd': p.duration,
            '--delay': p.delay,
            '--dx': p.dx,
          }}
        />
      ))}
    </div>
  );
}
