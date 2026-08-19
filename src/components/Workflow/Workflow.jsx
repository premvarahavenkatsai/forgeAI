import { useState } from 'react';
import './Workflow.css';

const STAGES = [
  {
    step: '01',
    label: 'EXPLORE',
    title: 'Understand unfamiliar code.',
    description: 'Onboard to legacy repositories or complex PRs in minutes with automated architectural summaries and call graphs.'
  },
  {
    step: '02',
    label: 'ANALYZE',
    title: 'Trace logic, dependencies and risks.',
    description: 'Diagnose subtle bugs and null safety violations across multiple service layers before customer impact.'
  },
  {
    step: '03',
    label: 'REVIEW',
    title: 'Understand the impact of changes.',
    description: 'Audit pull requests automatically for security regressions, un-sanitized inputs, and missing rate limit guards.'
  },
  {
    step: '04',
    label: 'ACT',
    title: 'Apply the fix you actually want.',
    description: 'Apply targeted refactors directly in your editor workspace or export automated patch reviews.'
  }
];

export default function Workflow() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section workflow" id="how-it-works" aria-labelledby="wf-heading">
      <div className="container">
        <div className="wf-header reveal">
          <p className="section-label">Developer Timeline</p>
          <h2 id="wf-heading" className="section-heading">
            Built for how engineers actually work.
          </h2>
          <p className="section-subheading">
            ForgeAI integrates into your daily dev loop from local code exploration to CI/CD production release.
          </p>
        </div>

        {/* Connected Horizontal Timeline Track */}
        <div className="wf-timeline reveal">
          <div className="wf-track-line" aria-hidden="true" />
          <div className="wf-steps">
            {STAGES.map((st, idx) => (
              <div
                key={st.step}
                className={`wf-step-card ${idx === activeStep ? 'wf-step-card--active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="wf-step-num">{st.step}</div>
                <span className="badge badge-accent" style={{ fontSize: '0.6rem' }}>{st.label}</span>
                <h3 className="wf-step-title">{st.title}</h3>
                <p className="wf-step-desc">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
