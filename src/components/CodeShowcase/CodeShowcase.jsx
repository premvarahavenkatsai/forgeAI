import { useState } from 'react';
import './CodeShowcase.css';

const SHOWCASE_ITEMS = [
  {
    id: 'intent',
    label: 'Intent Detection',
    title: 'Recognizes underlying algorithm & design pattern',
    desc: 'ForgeAI maps low-level statements to high-level system behavior so you don\'t waste time reverse-engineering intent.',
    codeHighlightLine: 3,
    badgeText: 'Algorithmic Pattern'
  },
  {
    id: 'risk',
    label: 'Risk Analysis',
    title: 'Surfaces subtle race conditions & edge cases',
    desc: 'Evaluates async concurrency, resource leaks, unhandled rejections, and missing rate limits across service boundaries.',
    codeHighlightLine: 6,
    badgeText: 'Security Risk'
  },
  {
    id: 'explanation',
    label: 'Structured Explanation',
    title: 'Generates human-readable walkthroughs',
    desc: 'Translates dense code into concise summaries for code reviews, onboarding, or security compliance audits.',
    codeHighlightLine: 10,
    badgeText: 'Human Readable'
  }
];

export default function CodeShowcase() {
  const [activeItem, setActiveItem] = useState(0);
  const current = SHOWCASE_ITEMS[activeItem];

  return (
    <section className="section code-showcase" id="code-showcase" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="showcase-header reveal">
          <p className="section-label">Deep Code Intelligence</p>
          <h2 id="showcase-heading" className="section-heading">
            Don't just generate code. Understand it.
          </h2>
          <p className="section-subheading">
            Generative AI writes code you have to maintain. ForgeAI gives you deep comprehension to review, audit, and ship with confidence.
          </p>
        </div>

        {/* Large Split Visualization */}
        <div className="showcase-grid reveal">
          {/* Left: Code Pane */}
          <div className="showcase-code-pane">
            <div className="showcase-pane-header">
              <span className="mono text-muted">auth-middleware.ts</span>
              <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>{current.badgeText}</span>
            </div>

            <div className="showcase-editor">
              <div className="showcase-gutter" aria-hidden="true">
                <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span>
              </div>
              <div className="showcase-lines">
                <div className={`sc-line ${current.codeHighlightLine === 1 ? 'sc-line--active' : ''}`}>
                  <span className="tok-kw">export async function</span> <span className="tok-fn">verifySession</span>(req, res) &#123;
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 2 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-kw">const</span> token = req.headers[<span className="tok-str">'authorization'</span>];
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 3 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-cm">// Intent: Bearer token extraction & verification</span>
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 4 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-kw">if</span> (!token) <span className="tok-kw">return</span> res.status(401).send();
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 5 ? 'sc-line--active' : ''}`}>
                  &nbsp;
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 6 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-cm">// ⚠️ Risk: Async payload decoded without signature check</span>
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 7 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-kw">const</span> payload = jwt.decode(token);
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 8 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-kw">const</span> user = <span className="tok-kw">await</span> db.users.find(payload.sub);
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 9 ? 'sc-line--active' : ''}`}>
                  &nbsp;
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 10 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;<span className="tok-cm">// Explanation: Attaches authenticated user context</span>
                </div>
                <div className={`sc-line ${current.codeHighlightLine === 11 ? 'sc-line--active' : ''}`}>
                  &nbsp;&nbsp;req.user = user; next(); &#125;
                </div>
              </div>
            </div>
          </div>

          {/* Right: Intelligence Panel */}
          <div className="showcase-info-pane">
            {/* Vertical Comprehension Pipeline Connection */}
            <div className="sc-flow-track" aria-label="Comprehension Pipeline">
              <span className="sc-flow-node">CODE</span>
              <span className="sc-flow-arrow">↓</span>
              <span className="sc-flow-node">INTENT</span>
              <span className="sc-flow-arrow">↓</span>
              <span className="sc-flow-node">RISK</span>
              <span className="sc-flow-arrow">↓</span>
              <span className="sc-flow-node sc-flow-node--active">RECOMMENDATION</span>
            </div>

            <div className="showcase-selector">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  className={`sc-select-btn ${idx === activeItem ? 'sc-select-btn--active' : ''}`}
                  onClick={() => setActiveItem(idx)}
                >
                  <span className="sc-select-label">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="showcase-detail-card">
              <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>{current.label}</span>
              <h3 className="sc-detail-title">{current.title}</h3>
              <p className="sc-detail-desc">{current.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
