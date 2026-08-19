import { useState } from 'react';
import './Capabilities.css';

const TABS = [
  {
    id: 'understand',
    label: '01 / UNDERSTAND',
    title: 'Explain complex code in plain language',
    subtitle: 'Instantly digest legacy files, un-documented methods, and multi-service control flows without reading thousands of lines.',
    code: `// Payment Webhook Processor
export async function handleWebhook(event: WebhookEvent) {
  const sig = event.headers['stripe-signature'];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  const verified = await stripe.webhooks.constructEventAsync(
    event.body, sig, secret
  );

  return dispatchToOrderQueue(verified.data.object);
}`,
    response: {
      type: 'Explanation',
      badge: 'Intent & Architecture',
      content: 'This webhook handler verifies Stripe signatures using async cryptography before dispatching verified payment events to your backend order processing queue.',
      bullets: [
        'Signature validation prevents fake payment notifications',
        'Asynchronous queue dispatch prevents API timeouts during spikes',
        'Idempotency key recommended to handle duplicate events'
      ]
    }
  },
  {
    id: 'debug',
    label: '02 / DEBUG',
    title: 'Pinpoint root cause before runtime failure',
    subtitle: 'ForgeAI traces state mutation, promise rejections, and null safety vulnerabilities across function boundaries.',
    code: `// User Session Lookup
async function getSessionUser(req: Request) {
  const session = await db.sessions.find(req.cookies.sid);
  // ⚠️ Potential null dereference if session expired
  const user = await db.users.find(session.userId);
  return user;
}`,
    response: {
      type: 'Bug Diagnosis',
      badge: 'Null Pointer Risk',
      content: 'If req.cookies.sid is expired or missing, session returns null. Dereferencing session.userId directly triggers an unhandled TypeError crash.',
      bullets: [
        'High severity: potential unhandled server crash',
        'Fix: optional chaining session?.userId or early return',
        'Automated fix available with 1-click apply'
      ]
    }
  },
  {
    id: 'improve',
    label: '03 / IMPROVE',
    title: 'Refactor for performance and maintainability',
    subtitle: 'Transform N+1 queries, un-cached network fetches, and redundant loops into clean, modern TypeScript.',
    code: `// Legacy User Fetching (N+1 Query)
const users = await db.users.findAll();
for (const user of users) {
  user.posts = await db.posts.findForUser(user.id);
}`,
    response: {
      type: 'Optimization',
      badge: 'N+1 Query Detected',
      content: 'Sequential await inside for-loop executes N additional queries for N users. Refactor to single batch query using IN clause or JOIN.',
      bullets: [
        'Performance impact: 94% latency reduction on 100+ records',
        'Database connections saved: N-1 per execution',
        'Optimized pattern: db.posts.findMany({ where: { userId: In(ids) } })'
      ]
    }
  }
];

export default function Capabilities() {
  const [activeTabId, setActiveTabId] = useState('understand');
  const activeTab = TABS.find(t => t.id === activeTabId) || TABS[0];

  return (
    <section className="section capabilities" id="capabilities" aria-labelledby="capabilities-heading">
      <div className="container">
        <div className="capabilities-header reveal">
          <p className="section-label">Core Capabilities</p>
          <h2 id="capabilities-heading" className="section-heading">
            One intelligence layer for your entire codebase.
          </h2>
          <p className="section-subheading">
            Whether you need to read unfamiliar code, debug broken logic, or optimize database calls, ForgeAI provides immediate clarity.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="cap-tabs reveal">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`cap-tab ${activeTabId === tab.id ? 'cap-tab--active' : ''}`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Interactive Split Demo */}
        <div className="cap-workspace reveal">
          {/* Left: Code Pane */}
          <div className="cap-pane cap-pane--code">
            <div className="cap-pane-header">
              <span className="cap-pane-title">SOURCE EXAMPLE</span>
              <span className="mono text-muted">TypeScript</span>
            </div>
            <pre className="cap-code-block">
              <code>{activeTab.code}</code>
            </pre>
          </div>

          {/* Right: AI Response Pane */}
          <div className="cap-pane cap-pane--response">
            <div className="cap-pane-header">
              <span className="cap-pane-title">FORGEAI RESPONSE</span>
              <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>{activeTab.response.badge}</span>
            </div>
            <div className="cap-response-body">
              <h3 className="cap-tab-title">{activeTab.title}</h3>
              <p className="cap-tab-sub">{activeTab.subtitle}</p>
              <div className="cap-analysis-box">
                <div className="cap-box-header">{activeTab.response.type}</div>
                <p className="cap-box-content">{activeTab.response.content}</p>
                <ul className="cap-bullets">
                  {activeTab.response.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
