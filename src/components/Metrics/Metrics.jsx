import './Metrics.css';

const METRICS = [
  { name: 'Security Posture', value: 92, status: 'Strong', trend: '↑ stable', badgeClass: 'badge-emerald' },
  { name: 'Reliability Index', value: 84, status: 'Good', trend: '↑ stable', badgeClass: 'badge-emerald' },
  { name: 'Dependency Health', value: 97, status: 'Healthy', trend: '↑ optimal', badgeClass: 'badge-accent' },
  { name: 'Maintainability', value: 74, status: 'Review', trend: '↓ needs attention', badgeClass: 'badge-amber' },
  { name: 'Performance Rating', value: 91, status: 'Excellent', trend: '↑ stable', badgeClass: 'badge-emerald' }
];

export default function Metrics() {
  return (
    <section className="section metrics" id="metrics" aria-labelledby="metrics-heading">
      <div className="container">
        <div className="metrics-header reveal">
          <p className="section-label">Engineering Signals</p>
          <h2 id="metrics-heading" className="section-heading">
            Engineering signals, without the noise.
          </h2>
          <p className="section-subheading">
            ForgeAI calculates continuous structural indices across security, reliability, and maintenance load without vanity metrics.
          </p>
        </div>

        <div className="metrics-card reveal">
          <div className="metrics-topbar">
            <span className="mono font-semibold">ENGINEERING SIGNALS DASHBOARD</span>
            <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>
              DEMO VISUALIZATION
            </span>
          </div>

          <div className="metrics-grid">
            {METRICS.map(m => (
              <div key={m.name} className="metric-row">
                <div className="metric-info">
                  <span className="metric-name">{m.name}</span>
                  <span className={`badge ${m.badgeClass}`} style={{ fontSize: '0.6rem' }}>
                    {m.status}
                  </span>
                </div>
                <div className="metric-bar-wrapper">
                  <div className="metric-bar" style={{ width: `${m.value}%` }} />
                </div>
                <div className="metric-right">
                  <span className="metric-val mono">{m.value}%</span>
                  <span className="metric-trend">{m.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
