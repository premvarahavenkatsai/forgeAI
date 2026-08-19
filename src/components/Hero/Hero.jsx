import './Hero.css';

// Syntax highlighting components for Dark IDE Centerpiece
const Kw = ({ children }) => <span className="tok-kw">{children}</span>;
const Fn = ({ children }) => <span className="tok-fn">{children}</span>;
const Cm = ({ children }) => <span className="tok-cm">{children}</span>;
const Str = ({ children }) => <span className="tok-str">{children}</span>;
const Typ = ({ children }) => <span className="tok-typ">{children}</span>;

export default function Hero({ onDemoClick }) {
  const handleHowItWorksClick = () => {
    const el = document.querySelector('#how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero section" id="hero" aria-labelledby="hero-heading">
      <div className="container hero__container">
        
        {/* ── Editorial Hero Copy ───────────────────────────────── */}
        <div className="hero__copy">
          <div className="badge badge-accent reveal hero__badge">
            <span className="hero__badge-dot" />
            AI CODE INTELLIGENCE
          </div>

          <h1 id="hero-heading" className="hero__heading reveal reveal-delay-1">
            Understand your code.<br />
            <span className="hero__heading-accent">Before it becomes a problem.</span>
          </h1>

          <p className="hero__subtext reveal reveal-delay-2">
            ForgeAI reads your codebase in context, surfaces the risks that matter, and explains what to change before a small issue becomes a production problem.
          </p>

          <div className="hero__actions reveal reveal-delay-3">
            <button
              className="btn btn-primary btn-lg hero__cta"
              onClick={onDemoClick}
              aria-label="Explore ForgeAI interactive workspace"
            >
              Explore ForgeAI
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="btn btn-ghost btn-lg hero__secondary"
              onClick={handleHowItWorksClick}
              aria-label="See how ForgeAI works"
            >
              See how it works
            </button>
          </div>

          {/* Honest Concept Badge */}
          <div className="hero__honest-badge reveal reveal-delay-3">
            <span className="honest-dot" />
            <span>Interactive product concept · 2026</span>
          </div>
        </div>

        {/* ── Dominant Developer Workspace Centerpiece ────────────── */}
        <div className="hero__workspace-wrapper reveal reveal-delay-2">
          <div className="hero__workspace-header-bar">
            <span className="hero__ws-tag">FORGEAI STUDIO WORKSPACE</span>
            <span className="hero__ws-status">
              <span className="ws-dot" /> 3 Risks Detected
            </span>
          </div>

          {/* Authentic Dark IDE Container */}
          <div className="hero-ide" role="img" aria-label="ForgeAI developer workspace preview">
            {/* Titlebar */}
            <div className="hero-ide__titlebar">
              <div className="hero-ide__dots">
                <span className="ide-dot ide-dot--red" />
                <span className="ide-dot ide-dot--yellow" />
                <span className="ide-dot ide-dot--green" />
              </div>
              <div className="hero-ide__title">
                <span className="ide-wordmark">forge-platform</span>
                <span className="ide-sep">/</span>
                <span className="ide-file">src/auth-service.ts</span>
              </div>
              <div className="hero-ide__status">
                <span className="ide-status-dot" />
                <span>Context Indexed</span>
              </div>
            </div>

            {/* 3-Panel Body */}
            <div className="hero-ide__body">
              {/* Panel 1: File Tree */}
              <div className="hero-ide__tree" aria-hidden="true">
                <div className="tree-header">PROJECT</div>
                <div className="tree-node tree-node--dir">📁 src</div>
                <div className="tree-node tree-node--file tree-node--active">
                  <span className="tree-icon">📄</span> auth-service.ts
                </div>
                <div className="tree-node tree-node--file">
                  <span className="tree-icon">📄</span> middleware.ts
                </div>
                <div className="tree-node tree-node--file">
                  <span className="tree-icon">📄</span> api.ts
                </div>
                <div className="tree-node tree-node--dir">📁 config</div>
              </div>

              {/* Panel 2: Dark Code Editor */}
              <div className="hero-ide__editor">
                <div className="editor-tabs">
                  <div className="editor-tab editor-tab--active">
                    <span className="tab-icon">ts</span> auth-service.ts
                  </div>
                  <div className="editor-tab">
                    <span className="tab-icon">ts</span> middleware.ts
                  </div>
                </div>

                <div className="editor-code">
                  <div className="editor-gutter" aria-hidden="true">
                    <span>1</span><span>2</span><span>3</span><span>4</span>
                    <span>5</span><span>6</span><span>7</span><span>8</span>
                    <span>9</span><span>10</span><span>11</span>
                  </div>

                  <div className="editor-lines">
                    <div className="code-line"><Kw>import</Kw> &#123; validateToken &#125; <Kw>from</Kw> <Str>'./auth'</Str>;</div>
                    <div className="code-line">&nbsp;</div>
                    <div className="code-line"><Kw>export async function</Kw> <Fn>verifySession</Fn>(req, res) &#123;</div>
                    <div className="code-line code-line--active" style={{ paddingLeft: '1rem' }}>
                      <Cm>// ⚠️ Security Risk: Processing occurs before token validation</Cm>
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1rem' }}>
                      <Kw>const</Kw> result = <Kw>await</Kw> <Fn>processRequest</Fn>(req.body);
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1rem' }}>
                      <Kw>const</Kw> user = <Fn>validateToken</Fn>(req.headers.token);
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1rem' }}>
                      <Kw>if</Kw> (!user) &#123; <Kw>return</Kw> res.status(401).send(); &#125;
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1rem' }}>
                      <Kw>return</Kw> res.json(&#123; user, result &#125;);
                    </div>
                    <div className="code-line">&#125;</div>
                  </div>
                </div>

                <div className="editor-statusbar">
                  <span>TypeScript</span>
                  <span>UTF-8</span>
                  <span>Ln 4, Col 12</span>
                  <span className="status-highlight">ForgeAI Active</span>
                </div>
              </div>

              {/* Panel 3: AI Intelligence Output */}
              <div className="hero-ide__ai">
                <div className="ai-panel-header">
                  <span className="ai-header-title">FORGEAI INTELLIGENCE</span>
                  <span className="badge badge-red" style={{ fontSize: '0.625rem' }}>1 HIGH</span>
                </div>

                <div className="ai-panel-body">
                  <div className="ai-card ai-card--high">
                    <div className="ai-card-top">
                      <span className="badge badge-red" style={{ fontSize: '0.6rem' }}>HIGH</span>
                      <span className="ai-card-title">Token validation issue</span>
                    </div>
                    <p className="ai-card-desc">
                      Authentication check is deferred after processRequest execution. Invalid token processes request body first.
                    </p>

                    <div className="ai-section-title">SUGGESTED REFACTOR</div>
                    <div className="ai-card-diff">
                      <div className="diff-line diff-line--remove">- const result = await processRequest(req.body);</div>
                      <div className="diff-line diff-line--add">+ const user = validateToken(req.headers.token);</div>
                      <div className="diff-line diff-line--add">+ if (!user) throw new AuthError('Unauthorized');</div>
                    </div>

                    <div className="ai-card-actions">
                      <button className="btn btn-sm btn-primary" onClick={onDemoClick}>View in Workspace</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
