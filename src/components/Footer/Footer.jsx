import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-brand-title">
            <span className="footer-logo">ForgeAI</span>
            <span className="footer-tag">Studio</span>
          </div>
          <p className="footer-tagline">
            AI code intelligence for engineers who want context before changes.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <span className="footer-title">PRODUCT</span>
            <a href="#product-demo">Overview</a>
            <a href="#product-demo">Interactive Workspace</a>
            <a href="#capabilities">Capabilities</a>
          </div>

          <div className="footer-col">
            <span className="footer-title">PLATFORM</span>
            <a href="#architecture">Architecture Map</a>
            <a href="#pr-review">PR Review</a>
            <a href="#dependencies">Dependency Graph</a>
            <a href="#metrics">Engineering Signals</a>
          </div>

          <div className="footer-col">
            <span className="footer-title">LEGAL</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>Concept product · 2026</span>
        <span>ForgeAI Developer Studio</span>
      </div>
    </footer>
  );
}
