import { useState } from 'react';
import './HowItWorks.css';

const STEPS = [
  {
    number: '01',
    title: 'CONNECT',
    heading: 'Link your repository in seconds',
    description: 'Connect GitHub, GitLab, or local CLI. ForgeAI indexes symbol graphs, imports, and cross-file calls automatically without uploading raw source data.',
    visual: {
      type: 'Terminal',
      content: `$ forgeai connect --repo github.com/acme/api\n✓ Repository authenticated\n✓ Symbol graph constructed (1,420 nodes)\n✓ Ready for query`
    }
  },
  {
    number: '02',
    title: 'ANALYZE',
    heading: 'Deterministic static & AST audit',
    description: 'ForgeAI runs Abstract Syntax Tree parsing and control flow analysis to track data propagation from entry points down to database execution.',
    visual: {
      type: 'Analysis Graph',
      content: `AST Trace: req.body → validateSchema() → DB.insert()\n├─ Type safety check: 100% passed\n├─ Error boundary check: 1 warning\n└─ Auth check: Gate verified`
    }
  },
  {
    number: '03',
    title: 'UNDERSTAND',
    heading: 'AI reasoning engine correlates context',
    description: 'LLM reasoning layers context on top of structural static analysis to explain why bugs occur and summarize complex business logic.',
    visual: {
      type: 'Intelligence Output',
      content: `FORGEAI SUMMARY:\n"Function processPayment handles token verification and retry logic. If network fails during step 2, transaction state is preserved safely."`
    }
  },
  {
    number: '04',
    title: 'ACT',
    heading: 'Apply 1-click fixes & PR comments',
    description: 'Review automated diffs directly in your IDE or GitHub pull requests. Accept patches with a single click or refine suggestions inline.',
    visual: {
      type: 'Diff Patch',
      content: `git patch #402:\n- const token = req.query.token;\n+ const token = req.headers['x-auth-token'];\n✓ Patch applied successfully`
    }
  }
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = STEPS[activeStep];

  return (
    <section className="section how-it-works" id="how-it-works" aria-labelledby="how-heading">
      <div className="container">
        <div className="how-header reveal">
          <p className="section-label">Engine Architecture</p>
          <h2 id="how-heading" className="section-heading">
            From repository connection to automated fix in four steps.
          </h2>
          <p className="section-subheading">
            ForgeAI combines static AST graph analysis with LLM reasoning to ensure zero hallucination and maximum developer speed.
          </p>
        </div>

        {/* 4-Step Connected Journey */}
        <div className="how-timeline reveal">
          <div className="timeline-line" aria-hidden="true" />
          <div className="timeline-steps">
            {STEPS.map((step, idx) => (
              <button
                key={step.number}
                className={`timeline-step ${idx === activeStep ? 'timeline-step--active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="step-num">{step.number}</div>
                <div className="step-label">{step.title}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step Detail Visual Card */}
        <div className="how-card reveal">
          <div className="how-card-left">
            <span className="badge badge-accent" style={{ fontSize: '0.625rem' }}>
              STEP {currentStep.number} — {currentStep.title}
            </span>
            <h3 className="how-card-heading">{currentStep.heading}</h3>
            <p className="how-card-desc">{currentStep.description}</p>
          </div>

          <div className="how-card-right">
            <div className="visual-window">
              <div className="visual-window-header">
                <span className="window-dots"><span /><span /><span /></span>
                <span className="window-title">{currentStep.visual.type}</span>
              </div>
              <pre className="visual-window-body">
                <code>{currentStep.visual.content}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
