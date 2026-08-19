import { useState, useEffect, useRef } from 'react';
import './LoginModal.css';

export default function LoginModal({ isOpen, onClose, reason = 'general', onStartDemo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const emailRef = useRef(null);
  const modalRef = useRef(null);

  // Focus trap & escape
  useEffect(() => {
    if (!isOpen) return;

    // Auto-focus first input
    setTimeout(() => emailRef.current?.focus(), 60);

    const handleKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }

      // Focus trap
      if (e.key !== 'Tab') return;
      const focusable = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setStatus('idle');
      setEmail('');
      setPassword('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate async sign-in
    setTimeout(() => setStatus('success'), 1200);
  };

  if (!isOpen) return null;

  const headerTitles = {
    general: 'Sign in to ForgeAI',
    welcome: 'Welcome to ForgeAI Studio',
    'post-demo': 'Demo Test Completed! 🔥'
  };

  const headerSubtitles = {
    general: 'Sign in to access your developer workspace & code reviews.',
    welcome: 'Choose whether to sign in or explore the interactive demo first.',
    'post-demo': 'Sign in to save workspace patches, sync repos, and export refactored code.'
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div
        ref={modalRef}
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          className="modal__close"
          onClick={onClose}
          aria-label="Close sign-in modal"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {status === 'success' ? (
          <div className="modal__success" role="status" aria-live="polite">
            <div className="modal__success-icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.4)" strokeWidth="1.5"/>
                <path d="M8 16l5 5 9-9" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="modal__success-title">Demo sign-in successful.</h2>
            <p className="modal__success-note">Demo environment active — workspace connected.</p>
            <button className="btn btn-primary modal__success-btn" onClick={onClose}>
              Continue to Workspace
            </button>
          </div>
        ) : (
          <>
            <div className="modal__header">
              <h2 id="modal-heading" className="modal__heading">
                {headerTitles[reason] || headerTitles.general}
              </h2>
              <p className="modal__sub">
                {headerSubtitles[reason] || headerSubtitles.general}
              </p>
            </div>

            <form className="modal__form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="signin-email" className="form-label">
                  Email address
                </label>
                <input
                  ref={emailRef}
                  id="signin-email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  aria-describedby="email-hint"
                />
                <span id="email-hint" className="visually-hidden">Enter any email to demo sign in</span>
              </div>

              <div className="form-field">
                <label htmlFor="signin-password" className="form-label">
                  Password
                </label>
                <input
                  id="signin-password"
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
                <button
                  type="submit"
                  className={`btn btn-primary modal__submit${status === 'loading' ? ' modal__submit--loading' : ''}`}
                  disabled={status === 'loading'}
                  aria-busy={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Signing in...
                    </>
                  ) : 'Sign in'}
                </button>

                {onStartDemo && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => { onClose(); onStartDemo(); }}
                  >
                    Test Interactive Demo First →
                  </button>
                )}
              </div>
            </form>

            <p className="modal__disclaimer">
              Demo sandbox mode — no credit card or account creation required.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
