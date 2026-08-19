import { useState } from 'react';
import './DependencyGraph.css';

const DEPS = [
  {
    id: 'jwt',
    name: 'jsonwebtoken (JWT)',
    version: 'v9.0.2',
    usedBy: ['Auth Service', 'Session Manager'],
    impact: ['Authentication Verification', 'Session Token Refresh'],
    riskLevel: 'MEDIUM',
    badgeClass: 'badge-amber',
    notes: 'Provides RSA signature validation for incoming Bearer headers. Modification alters session validation logic.'
  },
  {
    id: 'redis',
    name: 'ioredis (Redis Client)',
    version: 'v5.3.2',
    usedBy: ['Session Manager', 'Rate Limiter'],
    impact: ['Session Storage', 'API Rate Limiting'],
    riskLevel: 'LOW',
    badgeClass: 'badge-emerald',
    notes: 'Handles high-throughput session key caching and rate limit counters.'
  },
  {
    id: 'user-api',
    name: 'User Data API',
    version: 'Internal Module',
    usedBy: ['Auth Service', 'Payment Service'],
    impact: ['User Lookup', 'Billing Authorization'],
    riskLevel: 'HIGH',
    badgeClass: 'badge-red',
    notes: 'Internal RPC layer for user profile data. Changes propagate to payment verification.'
  }
];

export default function DependencyGraph() {
  const [selectedDepId, setSelectedDepId] = useState('jwt');
  const selectedDep = DEPS.find(d => d.id === selectedDepId) || DEPS[0];

  return (
    <section className="section dep-graph" id="dependencies" aria-labelledby="dep-heading">
      <div className="container">
        <div className="dep-header reveal">
          <p className="section-label">Impact Analysis</p>
          <h2 id="dep-heading" className="section-heading">
            See what changes before you change it.
          </h2>
          <p className="section-subheading">
            ForgeAI maps internal and external dependency trees so you can predict blast radius before refactoring shared libraries.
          </p>
        </div>

        {/* Workspace Card */}
        <div className="dep-card reveal">
          <div className="dep-topbar">
            <div className="dep-title">
              <span className="mono font-semibold">DEPENDENCY MAPPING</span>
              <span className="mono text-muted">auth-service</span>
            </div>
            <span className="badge badge-accent" style={{ fontSize: '0.65rem' }}>DEMO WORKSPACE</span>
          </div>

          <div className="dep-body">
            {/* Left Graph Node List */}
            <div className="dep-nodes-list">
              <div className="dep-list-header">SELECT DEPENDENCY TO INSPECT</div>

              {DEPS.map(dep => (
                <div
                  key={dep.id}
                  className={`dep-node-item ${dep.id === selectedDepId ? 'dep-node-item--selected' : ''}`}
                  onClick={() => setSelectedDepId(dep.id)}
                >
                  <div className="dep-node-top">
                    <span className="dep-node-name">{dep.name}</span>
                    <span className={`badge ${dep.badgeClass}`} style={{ fontSize: '0.6rem' }}>
                      {dep.riskLevel} IMPACT
                    </span>
                  </div>
                  <span className="dep-node-ver">{dep.version}</span>
                </div>
              ))}
            </div>

            {/* Right Impact Detail Viewer */}
            <div className="dep-detail-viewer">
              <div className="dep-detail-header">
                <span className="dep-detail-title">{selectedDep.name}</span>
                <span className="mono text-muted">{selectedDep.version}</span>
              </div>

              <div className="dep-detail-body">
                <p className="dep-notes">{selectedDep.notes}</p>

                <div className="dep-impact-grid">
                  <div className="dep-impact-box">
                    <span className="dep-box-label">USED BY MODULES</span>
                    <ul className="dep-box-list">
                      {selectedDep.usedBy.map((mod, i) => (
                        <li key={i}>{mod}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="dep-impact-box">
                    <span className="dep-box-label">POTENTIAL IMPACTED AREAS</span>
                    <ul className="dep-box-list">
                      {selectedDep.impact.map((area, i) => (
                        <li key={i}>{area}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="dep-footer-hint mono">
                  <span>Scope: 2 Modules · 4 System Traces · Demo workspace</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
