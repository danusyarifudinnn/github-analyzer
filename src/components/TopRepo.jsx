import { getLangColor } from './RepoCard';

export default function TopRepo({ repo }) {
  if (!repo) return null;

  const updatedAt = new Date(repo.updated_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <section className="top-repo-container">
      <h3 className="section-label">
        <span className="blink-dot"></span> 
        COMMAND: SHOW_PRIORITY_NODE
      </h3>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="top-repo-card"
      >
        {/* Hacker Rank Badge */}
        <div className="rank-badge">
          RANK: #01_MOST_STARRED
        </div>

        {/* Header Section */}
        <div className="repo-header">
          <div className="repo-title-wrapper">
             <span className="title-prefix">{'>'}</span>
             <span className="repo-name">{repo.name}</span>
          </div>
        </div>

        {/* Description */}
        {repo.description && (
          <p className="repo-desc">
            {repo.description}
          </p>
        )}

        {/* Stats Grid */}
        <div className="stats-container">
          {/* Stars - The Gold Focus */}
          <div className="stat-item gold-stat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="stat-value">{repo.stargazers_count.toLocaleString()}</span>
            <span className="stat-unit">STARS</span>
          </div>

          <div className="stat-divider" />

          {/* Forks */}
          <div className="stat-item">
            <span className="stat-value">{repo.forks_count.toLocaleString()}</span>
            <span className="stat-unit">FORKS</span>
          </div>

          {/* Language - Pushed to right */}
          {repo.language && (
            <div className="lang-tag">
              <span className="lang-dot" style={{ background: getLangColor(repo.language) }} />
              <span>{repo.language}</span>
            </div>
          )}
        </div>

        {/* Footer Meta */}
        <div className="card-footer">
          <span className="timestamp">LAST_SYNC: {updatedAt.toUpperCase()}</span>
          <span className="status-ok">STATUS: STABLE</span>
        </div>
      </a>

      <style>{`
        .top-repo-container {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          margin-bottom: 40px;
        }

        .section-label {
          color: #00ff41;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          letter-spacing: 2px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          opacity: 0.8;
        }

        .top-repo-card {
          display: block;
          text-decoration: none;
          background: rgba(0, 20, 0, 0.2);
          border: 1px solid rgba(255, 215, 0, 0.2);
          border-radius: 4px;
          padding: clamp(16px, 4vw, 30px);
          position: relative;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .top-repo-card:hover {
          border-color: rgba(255, 215, 0, 0.6);
          background: rgba(255, 215, 0, 0.03);
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.1);
          transform: translateY(-4px);
        }

        .rank-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: rgba(255, 215, 0, 0.1);
          color: #FFD700;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(8px, 2vw, 10px);
          padding: 5px 8px;
          border-left: 1px solid rgba(255, 215, 0, 0.2);
          border-bottom: 1px solid rgba(255, 215, 0, 0.2);
          letter-spacing: 0.5px;
          white-space: nowrap;
          max-width: 60%;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        @media (min-width: 480px) { .rank-badge { font-size: 10px; padding: 6px 12px; letter-spacing: 1px; max-width: none; } }

        .repo-title-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
        }

        .title-prefix {
          color: #FFD700;
          font-weight: 900;
        }

        .repo-name {
          color: #fff;
          font-size: clamp(16px, 4vw, 24px);
          font-weight: 800;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: -0.5px;
          word-break: break-word;
        }

        .repo-desc {
          color: #8b949e;
          font-size: clamp(12px, 2.5vw, 14px);
          line-height: 1.7;
          margin-bottom: clamp(16px, 4vw, 30px);
          max-width: 100%;
          word-break: break-word;
        }

        .stats-container {
          display: flex;
          align-items: center;
          gap: clamp(12px, 3vw, 25px);
          padding-top: 16px;
          border-top: 1px dashed rgba(255, 215, 0, 0.1);
          flex-wrap: wrap;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .gold-stat {
          color: #FFD700;
        }

        .stat-value {
          font-size: clamp(14px, 3.5vw, 18px);
          font-weight: 800;
          font-family: 'JetBrains Mono', monospace;
        }

        .stat-unit {
          font-size: clamp(8px, 2vw, 10px);
          opacity: 0.5;
          letter-spacing: 1px;
        }

        .stat-divider {
          width: 1px;
          height: 20px;
          background: rgba(255, 215, 0, 0.1);
        }

        .lang-tag {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #e6edf3;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 10px;
          border-radius: 4px;
        }

        .lang-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .card-footer {
          margin-top: clamp(16px, 3vw, 25px);
          display: flex;
          justify-content: space-between;
          opacity: 0.3;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(8px, 2vw, 10px);
          letter-spacing: 1px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .status-ok {
          color: #00ff41;
        }

        .blink-dot {
          width: 8px;
          height: 8px;
          background: #00ff41;
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.4; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}