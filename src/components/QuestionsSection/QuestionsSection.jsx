import { useState } from 'react';
import './QuestionsSection.css';

const QUESTIONS = [
  {
    id: 'q1',
    question: 'Why does this function exist?',
    tag: 'Architectural Intent',
    answerTitle: 'Intent & Control Flow Summary',
    answerText: 'This helper validates signed session tokens from request headers before delegating user state lookup to the database layer. It acts as an authentication gate for protected API routes.',
    codeSnippet: `// ForgeAI Answer:\n// Purpose: Validate Bearer tokens & gate session lookup\n// Location: src/auth.ts:14`
  },
  {
    id: 'q2',
    question: 'What\'s affected if I change it?',
    tag: 'Blast Radius Mapping',
    answerTitle: 'Upstream & Downstream Impact',
    answerText: 'Modifying verifySession signature affects 4 API endpoint handlers: /api/user/profile, /api/checkout, /api/orders, and /api/settings.',
    codeSnippet: `// Impact Scope: 4 Handlers\n// 12 Dependent Call Sites\n// Re-test required: Auth, Billing, Profile`
  },
  {
    id: 'q3',
    question: 'Where could this fail?',
    tag: 'Risk Analysis',
    answerTitle: 'Uncaught Promise Rejections & Nulls',
    answerText: 'If the DB connection drops during user lookup, the async promise rejects without a catch block. This triggers an unhandled rejection in production.',
    codeSnippet: `// ⚠️ Potential Failure Mode:\n// Uncaught DB connection timeout\n// Fix: Wrap in try/catch or async boundary`
  },
  {
    id: 'q4',
    question: 'What should I fix first?',
    tag: 'Priority Matrix',
    answerTitle: 'Risk-Weighted Backlog',
    answerText: 'Priority 1: Token validation ordering bug in auth.ts. Priority 2: Missing error handler in API middleware. Priority 3: Unused lodash dependency.',
    codeSnippet: `// Action Item #1 (HIGH): Token validation order\n// Action Item #2 (MED): Error handler\n// Action Item #3 (LOW): Bundle cleanup`
  }
];

export default function QuestionsSection() {
  const [activeQId, setActiveQId] = useState('q1');
  const activeQ = QUESTIONS.find(q => q.id === activeQId) || QUESTIONS[0];

  return (
    <section className="section questions-section" id="questions" aria-labelledby="q-heading">
      <div className="container">
        <div className="q-header reveal">
          <p className="section-label">Contextual Comprehension</p>
          <h2 id="q-heading" className="section-heading">
            One codebase. Many questions.
          </h2>
          <p className="section-subheading">
            Engineering isn't just writing syntax — it's finding answers. ForgeAI provides context-aware answers grounded in your actual code graph.
          </p>
        </div>

        {/* Interactive Questions Split */}
        <div className="q-grid reveal">
          {/* Left Questions List */}
          <div className="q-list">
            {QUESTIONS.map(item => (
              <button
                key={item.id}
                className={`q-item ${item.id === activeQId ? 'q-item--active' : ''}`}
                onClick={() => setActiveQId(item.id)}
              >
                <span className="q-tag">{item.tag}</span>
                <span className="q-text">{item.question}</span>
              </button>
            ))}
          </div>

          {/* Right ForgeAI Answer Preview */}
          <div className="q-answer-card">
            <div className="q-answer-topbar">
              <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>FORGEAI ANSWER PREVIEW</span>
              <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>Demo workspace</span>
            </div>

            <div className="q-answer-content">
              <h3 className="q-ans-title">{activeQ.answerTitle}</h3>
              <p className="q-ans-text">{activeQ.answerText}</p>

              <div className="q-code-preview">
                <pre><code>{activeQ.codeSnippet}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
