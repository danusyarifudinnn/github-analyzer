import React from 'react';

// 1. Definisikan Map Warna
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  default: '#00ff41',
};

// 2. EXPORT NAMED (Ini yang dicari TopRepo.jsx)
export function getLangColor(lang) {
  return LANG_COLORS[lang] || LANG_COLORS.default;
}

// 3. ICONS
const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--color-primary)' }}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ForkIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" />
    <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" /><line x1="12" y1="12" x2="12" y2="15" />
  </svg>
);

// 4. MAIN COMPONENT
export default function RepoCard({ repo, rank }) {
  const langColor = getLangColor(repo.language);

  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-card-matrix">
      {rank && rank <= 3 && <div className={`rank-accent rank-${rank}`} />}
      <div className="repo-header">
        <div className="repo-title-wrapper">
          <span className="terminal-prompt">{'>'}</span>
          <span className="repo-name-matrix">{repo.name.toUpperCase()}</span>
        </div>
        <div className="repo-badges">
          {repo.fork && <span className="matrix-badge-outline">FORKED</span>}
          {repo.archived && <span className="matrix-badge-warning">ARCHIVED</span>}
        </div>
      </div>
      <div className="repo-desc-container">
        <p className="repo-description">{repo.description || "NO_DESCRIPTION_AVAILABLE"}</p>
      </div>
      <div className="repo-footer-matrix">
        {repo.language && (
          <div className="footer-stat">
            <span className="lang-dot" style={{ background: langColor, boxShadow: `0 0 8px ${langColor}` }} />
            <span>{repo.language}</span>
          </div>
        )}
        <div className="footer-stat"><StarIcon /> <span>{repo.stargazers_count}</span></div>
        {repo.forks_count > 0 && <div className="footer-stat"><ForkIcon /> <span>{repo.forks_count}</span></div>}
        <div className="repo-topics-matrix">
          {repo.topics && repo.topics.slice(0, 2).map(topic => (
            <span key={topic} className="topic-tag">#{topic}</span>
          ))}
        </div>
      </div>

      <style>{`
        .repo-card-matrix { display: flex; flex-direction: column; background: rgba(0, 20, 0, 0.4); border: 1px solid rgba(0, 255, 65, 0.1); padding: 20px; text-decoration: none; color: rgba(255, 255, 255, 0.8); position: relative; transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1); overflow: hidden; min-height: 140px; }
        .repo-card-matrix:hover { border-color: var(--color-primary); background: rgba(0, 255, 65, 0.05); transform: translateY(-4px); box-shadow: 0 10px 30px rgba(0, 255, 65, 0.1); }
        .rank-accent { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; }
        .rank-1 { background: #00ff41; box-shadow: 2px 0 10px rgba(0, 255, 65, 0.5); }
        .rank-2 { background: rgba(0, 255, 65, 0.6); }
        .rank-3 { background: rgba(0, 255, 65, 0.3); }
        .repo-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; gap: 10px; }
        .repo-title-wrapper { display: flex; align-items: center; gap: 8px; }
        .terminal-prompt { color: var(--color-primary); font-weight: bold; font-family: monospace; }
        .repo-name-matrix { color: #fff; font-weight: 800; font-family: 'JetBrains Mono', monospace; font-size: 14px; letter-spacing: 0.5px; }
        .repo-description { font-size: 12px; line-height: 1.5; color: rgba(255, 255, 255, 0.5); margin: 0 0 15px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .repo-footer-matrix { margin-top: auto; display: flex; align-items: center; gap: 12px; font-size: 11px; font-family: monospace; flex-wrap: wrap; }
        .footer-stat { display: flex; align-items: center; gap: 5px; color: rgba(0, 255, 65, 0.7); }
        .lang-dot { width: 8px; height: 8px; border-radius: 50%; }
        .repo-topics-matrix { display: flex; gap: 8px; margin-left: auto; }
        .topic-tag { font-size: 9px; color: var(--color-primary); opacity: 0.6; }
        .matrix-badge-outline { font-size: 9px; border: 1px solid var(--color-primary); color: var(--color-primary); padding: 1px 4px; }
        .matrix-badge-warning { font-size: 9px; background: #ffaa00; color: #000; padding: 1px 4px; font-weight: bold; }
      `}</style>
    </a>
  );
}