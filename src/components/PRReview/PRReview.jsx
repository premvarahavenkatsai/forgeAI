import { useState } from 'react';
import './PRReview.css';

const FINDINGS = [
  {
    id: 'finding-1',
    severity: 'HIGH',
    badgeClass: 'badge-red',
    title: 'Authentication validation occurs after request processing.',
    file: 'src/auth.ts',
    line: 5,
    description: 'processRequest executes on unauthenticated payload input before validateToken checks the Bearer header. Deferring auth check can lead to unauthorized execution.',
    suggestion: 'Move validateToken check to the top of verifySession handler before invoking request processing.',
    diffBefore: '- const result = await processRequest(req.body);\n- const user = validateToken(req.headers.token);',
    diffAfter: '+ const user = validateToken(req.headers.token);\n+ if (!user) throw new AuthError();\n+ const result = await processRequest(req.body);'
  },
  {
    id: 'finding-2',
    severity: 'MEDIUM',
    badgeClass: 'badge-amber',
    title: 'Error handling exposes internal stack traces.',
    file: 'src/middleware.ts',
    line: 12,
    description: 'Catch block returns err.stack directly to client HTTP response. Internal path structure and database schema names are leaked in 500 error responses.',
    suggestion: 'Sanitize error payload and log full stack trace to server logger internally.',
    diffBefore: '- return res.status(500).json({ error: err.message, stack: err.stack });',
    diffAfter: '+ logger.error(\'Internal server error\', err);\n+ return res.status(500).json({ error: \'Internal Server Error\' });'
  }
];

export default function PRReview() {
  const [selectedFindingId, setSelectedFindingId] = useState('finding-1');
  const [activeView, setActiveView] = useState('review'); // 'review' | 'explanation'
  const currentFinding = FINDINGS.find(f => f.id === selectedFindingId) || FINDINGS[0];

  return (
    <section className="section pr-review" id="pr-review" aria-labelledby="pr-heading">
      <div className="container">
        <div className="pr-header reveal">
          <p className="section-label">Automated PR Intelligence</p>
          <h2 id="pr-heading" className="section-heading">
            Review changes before they reach production.
          </h2>
          <p className="section-subheading">
            ForgeAI inspects pull requests in your CI pipeline, highlighting structural risks, missing error bounds, and unverified data flows.
          </p>
        </div>

        {/* PR Interface Card */}
        <div className="pr-card reveal">
          {/* PR Header Bar */}
          <div className="pr-topbar">
            <div className="pr-meta">
              <span className="badge badge-accent">PR #284</span>
              <h3 className="pr-title">Improve authentication middleware</h3>
              <span className="pr-author">by alex-dev</span>
            </div>
            <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>
              2 Changed Files · Demo workspace
            </span>
          </div>

          {/* PR Content Body */}
          <div className="pr-body">
            {/* Left: Findings List */}
            <div className="pr-findings-list">
              <div className="pr-panel-header">
                <span>FORGEAI PR REVIEW</span>
                <span className="badge badge-amber">2 FINDINGS</span>
              </div>

              {FINDINGS.map(finding => (
                <div
                  key={finding.id}
                  className={`pr-finding-item ${finding.id === selectedFindingId ? 'pr-finding-item--selected' : ''}`}
                  onClick={() => setSelectedFindingId(finding.id)}
                >
                  <div className="pr-finding-top">
                    <span className={`badge ${finding.badgeClass}`} style={{ fontSize: '0.6rem' }}>
                      {finding.severity}
                    </span>
                    <span className="pr-finding-file">{finding.file}:{finding.line}</span>
                  </div>
                  <div className="pr-finding-title">{finding.title}</div>
                </div>
              ))}
            </div>

            {/* Right: Inspection / Diff Viewer */}
            <div className="pr-viewer">
              <div className="pr-viewer-tabs">
                <button
                  className={`pr-vtab ${activeView === 'review' ? 'pr-vtab--active' : ''}`}
                  onClick={() => setActiveView('review')}
                >
                  Review changes
                </button>
                <button
                  className={`pr-vtab ${activeView === 'explanation' ? 'pr-vtab--active' : ''}`}
                  onClick={() => setActiveView('explanation')}
                >
                  View explanation
                </button>
              </div>

              <div className="pr-viewer-body">
                {activeView === 'review' ? (
                  <div className="pr-review-view">
                    <div className="pr-view-desc">
                      <p>{currentFinding.description}</p>
                    </div>
                    
                    <div className="pr-diff-box">
                      <div className="pr-diff-header">SUGGESTED REFACTOR ({currentFinding.file})</div>
                      <pre className="pr-diff-code">
                        <code>
                          <span className="diff-del">{currentFinding.diffBefore}</span>{'\n'}
                          <span className="diff-add">{currentFinding.diffAfter}</span>
                        </code>
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="pr-explain-view">
                    <h4 className="explain-title">Why this finding matters</h4>
                    <p className="explain-text">{currentFinding.description}</p>
                    
                    <h4 className="explain-title">Recommendation</h4>
                    <p className="explain-text">{currentFinding.suggestion}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
