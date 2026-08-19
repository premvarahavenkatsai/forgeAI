import './FileToSystem.css';

const LAYERS = [
  {
    step: '01',
    label: 'FILE',
    title: 'Syntax & Scope',
    desc: 'Parses imports, declarations, and AST node positions within a single module.'
  },
  {
    step: '02',
    label: 'FUNCTION',
    title: 'Control Flow',
    desc: 'Traces parameters, conditional branches, async operations, and return values.'
  },
  {
    step: '03',
    label: 'DEPENDENCY',
    title: 'Cross-Module Impact',
    desc: 'Maps internal package references and third-party dependency boundaries.'
  },
  {
    step: '04',
    label: 'SERVICE',
    title: 'API & Boundaries',
    desc: 'Evaluates HTTP/gRPC interfaces, authentication middleware, and database access.'
  },
  {
    step: '05',
    label: 'SYSTEM',
    title: 'End-to-End Topology',
    desc: 'Correlates overall system health, security posture, and runtime risk profiles.'
  }
];

export default function FileToSystem() {
  return (
    <section className="section file-to-system" id="file-to-system" aria-labelledby="fts-heading">
      <div className="container">
        <div className="fts-header reveal">
          <p className="section-label">Multi-Layer Comprehension</p>
          <h2 id="fts-heading" className="section-heading">
            From file to system.
          </h2>
          <p className="section-subheading">
            ForgeAI doesn't stop at single-line syntax suggestions. It connects isolated code statements to full architecture.
          </p>
        </div>

        {/* Horizontal Progression Track */}
        <div className="fts-track reveal">
          {LAYERS.map((layer, i) => (
            <div key={layer.label} className="fts-card">
              <div className="fts-card-top">
                <span className="fts-step-num">{layer.step}</span>
                <span className="badge badge-accent" style={{ fontSize: '0.6rem' }}>{layer.label}</span>
              </div>
              <h3 className="fts-card-title">{layer.title}</h3>
              <p className="fts-card-desc">{layer.desc}</p>
              {i < LAYERS.length - 1 && <span className="fts-arrow" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
