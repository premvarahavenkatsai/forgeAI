import { useState, useEffect, useRef } from 'react';
import './CommandPalette.css';

const COMMANDS = [
  { id: 'theme', title: 'Toggle light/dark theme', subtitle: 'Switch active color scheme', action: 'toggle-theme' },
  { id: 'analyze', title: 'Analyze current file', subtitle: 'Run static & security logic audit', action: 'scroll-demo' },
  { id: 'explain', title: 'Explain code', subtitle: 'Get plain-language architectural summary', action: 'scroll-demo' },
  { id: 'security', title: 'Review security findings', subtitle: 'Check OWASP top 10 & token validation', action: 'scroll-demo' },
  { id: 'architecture', title: 'Show architecture map', subtitle: 'Inspect service dependencies and topology', action: 'scroll-architecture' },
  { id: 'dependencies', title: 'Inspect dependencies', subtitle: 'Evaluate impact scope and refactor risks', action: 'scroll-dependencies' },
  { id: 'reset', title: 'Reset workspace', subtitle: 'Restore default test code', action: 'reset-demo' },
];

export default function CommandPalette({ isOpen, onClose, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const filteredCommands = COMMANDS.filter(cmd =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          executeCommand(filteredCommands[selectedIndex]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  const executeCommand = (cmd) => {
    onClose();
    if (cmd.action === 'toggle-theme') {
      if (onToggleTheme) onToggleTheme();
    } else if (cmd.action === 'scroll-demo' || cmd.action === 'reset-demo') {
      document.querySelector('#product-demo')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.action === 'scroll-architecture') {
      document.querySelector('#architecture')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.action === 'scroll-dependencies') {
      document.querySelector('#dependencies')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose} aria-hidden="true">
      <div className="cmd-palette" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Command Palette">
        <div className="cmd-input-wrapper">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="cmd-search-icon">
            <circle cx="7" cy="7" r="5" stroke="var(--text-muted)" strokeWidth="1.3" />
            <path d="M11 11l3.5 3.5" stroke="var(--text-muted)" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or search ForgeAI..."
            value={query}
            onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
          />
          <span className="cmd-esc-badge">ESC</span>
        </div>

        <div className="cmd-results">
          {filteredCommands.length === 0 ? (
            <div className="cmd-empty">No matching commands found.</div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                className={`cmd-item ${idx === selectedIndex ? 'cmd-item--selected' : ''}`}
                onClick={() => executeCommand(cmd)}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div className="cmd-item-left">
                  <span className="cmd-item-title">{cmd.title}</span>
                  <span className="cmd-item-subtitle">{cmd.subtitle}</span>
                </div>
                <span className="cmd-enter-hint">↵</span>
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>ESC</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
