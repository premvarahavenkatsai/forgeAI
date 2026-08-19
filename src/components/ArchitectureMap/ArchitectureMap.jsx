import { useState } from 'react';
import './ArchitectureMap.css';

const NODES = [
  {
    id: 'gateway',
    name: 'API Gateway',
    type: 'Entrypoint',
    files: 6,
    deps: 3,
    issues: 0,
    status: 'Healthy',
    desc: 'Routes incoming HTTP/gRPC requests, terminates SSL, and validates client origin headers.'
  },
  {
    id: 'auth',
    name: 'Auth Service',
    type: 'Security Layer',
    files: 12,
    deps: 4,
    issues: 1,
    status: 'Warning',
    risky: true,
    desc: 'Handles token issuance, JWT verification, and user session lookup. Contains token validation order risk.'
  },
  {
    id: 'token',
    name: 'Token Validator',
    type: 'Sub-Module',
    files: 4,
    deps: 2,
    issues: 1,
    status: 'Warning',
    risky: true,
    desc: 'Verifies RSA signatures on Bearer tokens. Deferred validation bug flagged in auth.ts.'
  },
  {
    id: 'session',
    name: 'Session Manager',
    type: 'Sub-Module',
    files: 5,
    deps: 1,
    issues: 0,
    status: 'Healthy',
    desc: 'Caches user session state in Redis with 15-minute TTL expiration.'
  },
  {
    id: 'payment',
    name: 'Payment Service',
    type: 'Domain Service',
    files: 18,
    deps: 5,
    issues: 0,
    status: 'Healthy',
    desc: 'Processes checkout webhooks and communicates with payment gateway provider.'
  },
  {
    id: 'database',
    name: 'Database Cluster',
    type: 'Persistence',
    files: 8,
    deps: 0,
    issues: 0,
    status: 'Healthy',
    desc: 'PostgreSQL primary cluster with read replicas for user and transaction data.'
  }
];

export default function ArchitectureMap() {
  const [selectedNodeId, setSelectedNodeId] = useState('auth');
  const selectedNode = NODES.find(n => n.id === selectedNodeId) || NODES[1];

  return (
    <section className="section architecture-map" id="architecture" aria-labelledby="arch-heading">
      <div className="container">
        <div className="arch-header reveal">
          <p className="section-label">System Topology</p>
          <h2 id="arch-heading" className="section-heading">
            Understand the architecture, not just the file.
          </h2>
          <p className="section-subheading">
            ForgeAI maps structural service boundaries, cross-module calls, and data flow so you can evaluate the impact of changes across your entire stack.
          </p>
        </div>

        {/* Workspace Card */}
        <div className="arch-workspace reveal">
          <div className="arch-topbar">
            <div className="arch-title">
              <span className="mono font-semibold">SERVICE GRAPH</span>
              <span className="arch-badge">forge-platform</span>
            </div>
            <span className="badge badge-accent" style={{ fontSize: '0.65rem' }}>
              DEMO WORKSPACE
            </span>
          </div>

          <div className="arch-body">
            {/* Visual Node Diagram */}
            <div className="arch-diagram">
              {/* Node 1: API Gateway */}
              <div
                className={`arch-node ${selectedNodeId === 'gateway' ? 'arch-node--selected' : ''}`}
                onClick={() => setSelectedNodeId('gateway')}
              >
                <div className="arch-node-header">
                  <span className="arch-node-type">GATEWAY</span>
                  <span className="badge badge-emerald">Healthy</span>
                </div>
                <div className="arch-node-title">API Gateway</div>
              </div>

              <div className="arch-connector" />

              {/* Node 2: Auth Service (Container with Sub-modules) */}
              <div className="arch-group-container">
                <div
                  className={`arch-node arch-node--risky ${selectedNodeId === 'auth' ? 'arch-node--selected' : ''}`}
                  onClick={() => setSelectedNodeId('auth')}
                >
                  <div className="arch-node-header">
                    <span className="arch-node-type">SECURITY</span>
                    <span className="badge badge-amber">1 Issue</span>
                  </div>
                  <div className="arch-node-title">Auth Service</div>
                </div>

                <div className="arch-subnodes">
                  <div
                    className={`arch-subnode ${selectedNodeId === 'token' ? 'arch-subnode--selected' : ''}`}
                    onClick={(e) => { e.stopPropagation(); setSelectedNodeId('token'); }}
                  >
                    Token Validator
                  </div>
                  <div
                    className={`arch-subnode ${selectedNodeId === 'session' ? 'arch-subnode--selected' : ''}`}
                    onClick={(e) => { e.stopPropagation(); setSelectedNodeId('session'); }}
                  >
                    Session Manager
                  </div>
                </div>
              </div>

              <div className="arch-connector" />

              {/* Node 3: Payment Service */}
              <div
                className={`arch-node ${selectedNodeId === 'payment' ? 'arch-node--selected' : ''}`}
                onClick={() => setSelectedNodeId('payment')}
              >
                <div className="arch-node-header">
                  <span className="arch-node-type">SERVICE</span>
                  <span className="badge badge-emerald">Healthy</span>
                </div>
                <div className="arch-node-title">Payment Service</div>
              </div>

              <div className="arch-connector" />

              {/* Node 4: Database */}
              <div
                className={`arch-node ${selectedNodeId === 'database' ? 'arch-node--selected' : ''}`}
                onClick={() => setSelectedNodeId('database')}
              >
                <div className="arch-node-header">
                  <span className="arch-node-type">PERSISTENCE</span>
                  <span className="badge badge-emerald">Healthy</span>
                </div>
                <div className="arch-node-title">Database Cluster</div>
              </div>
            </div>

            {/* Selected Node Detail Panel */}
            <div className="arch-detail-panel">
              <div className="arch-panel-top">
                <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>{selectedNode.type}</span>
                <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>Demo workspace</span>
              </div>

              <h3 className="arch-panel-title">{selectedNode.name}</h3>
              <p className="arch-panel-desc">{selectedNode.desc}</p>

              <div className="arch-stats-grid">
                <div className="arch-stat-box">
                  <span className="arch-stat-val">{selectedNode.files}</span>
                  <span className="arch-stat-lbl">Files</span>
                </div>
                <div className="arch-stat-box">
                  <span className="arch-stat-val">{selectedNode.deps}</span>
                  <span className="arch-stat-lbl">Dependencies</span>
                </div>
                <div className="arch-stat-box">
                  <span className={`arch-stat-val ${selectedNode.issues > 0 ? 'text-amber' : ''}`}>
                    {selectedNode.issues}
                  </span>
                  <span className="arch-stat-lbl">Potential Issue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
