import './FinalCTA.css';

export default function FinalCTA({ onDemoClick }) {
  const handleWorkflowClick = () => {
    const el = document.querySelector('#how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section final-cta" id="final-cta" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-card reveal">
          <div className="cta-content">
            <div className="badge badge-accent" style={{ fontSize: '0.65rem' }}>
              FORGEAI DEVELOPER STUDIO
            </div>

            <h2 id="cta-heading" className="cta-heading">
              Your codebase is complicated enough.<br />
              Make understanding it easier.
            </h2>

            <p className="cta-subtext">
              ForgeAI turns unfamiliar code, risky changes and hidden dependencies into decisions you can act on.
            </p>

            <div className="cta-actions">
              <button className="btn btn-primary btn-lg cta-btn" onClick={onDemoClick}>
                Explore the workspace
              </button>
              <button className="btn btn-ghost btn-lg" onClick={handleWorkflowClick}>
                Review the workflow
              </button>
            </div>
          </div>

          {/* Embedded CLI Terminal Preview Box */}
          <div className="cta-terminal" aria-hidden="true">
            <div className="cta-terminal-header">
              <div className="cta-dots">
                <span className="cta-dot cta-dot--red" />
                <span className="cta-dot cta-dot--yellow" />
                <span className="cta-dot cta-dot--green" />
              </div>
              <span className="mono">forgeai-cli v2.4</span>
              <span className="badge badge-accent" style={{ fontSize: '0.55rem', marginLeft: 'auto' }}>
                DEMO WORKSPACE
              </span>
            </div>
            <pre className="cta-terminal-body">
              <code>{`$ forgeai analyze ./project

Scanning project...
✓ Structure mapped (14 files)
✓ Dependencies checked (4 modules)
✓ Security reviewed (Token order & error bounds)
⚠ 3 findings

Run 'forgeai fix' to apply automated patches.`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
