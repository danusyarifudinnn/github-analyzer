const StatBox = ({ label, value }) => (
  <div className="stat-box-matrix">
    <div className="stat-label-matrix">{label}</div>
    <div className="stat-value-matrix text-glow">
      {typeof value === 'number' ? value.toLocaleString() : value}
    </div>
    <div className="stat-bar-decor" />
  </div>
);

export default function ProfileCard({ user }) {
  if (!user) return null;

  return (
    <div className="profile-matrix-wrapper">
      <div className="profile-main-grid">
        
        {/* AVATAR SECTION */}
        <div className="avatar-container">
          <div className="avatar-frame">
            <img
              src={user.avatar_url}
              alt={`${user.login} avatar`}
              className="matrix-avatar"
            />
            <div className="avatar-glitch-overlay" />
          </div>
          <div className="status-badge-matrix">
            <span className="status-dot-blink" />
            TARGET_ACTIVE
          </div>
        </div>

        {/* INFO SECTION */}
        <div className="info-container">
          <div className="header-meta">
            <h2 className="user-full-name text-glow">
              {user.name || user.login}
            </h2>
            {user.type === 'Organization' && (
              <span className="org-tag">ORG_NODE</span>
            )}
          </div>
          
          <div className="user-handle-matrix">
            ID: <span className="highlight-text">{user.login.toUpperCase()}</span>
          </div>

          {user.bio && (
            <p className="user-bio-matrix">
              {`> DESCRIPTION: ${user.bio}`}
            </p>
          )}

          {/* META LINKS */}
          <div className="meta-links-matrix">
            {user.location && <MetaItem icon="📍" text={user.location} />}
            {user.company && <MetaItem icon="🏢" text={user.company} />}
            {user.blog && (
              <MetaItem 
                icon="🔗" 
                text={
                  <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                     target="_blank" rel="noopener noreferrer" className="matrix-link">
                    {user.blog.replace(/https?:\/\//, '')}
                  </a>
                } 
              />
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="action-container">
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="matrix-btn-large"
          >
            <span className="btn-inner">VIEW_REMOTE_PROFILE</span>
          </a>
        </div>
      </div>

      <div className="matrix-divider" />

      {/* STATS GRID */}
      <div className="stats-grid-matrix">
        <StatBox label="REPOS" value={user.public_repos} />
        <StatBox label="FOLLOWERS" value={user.followers} />
        <StatBox label="FOLLOWING" value={user.following} />
        {user.public_gists > 0 && <StatBox label="GISTS" value={user.public_gists} />}
      </div>

      <style>{`
        .profile-matrix-wrapper {
          padding: clamp(16px, 4vw, 30px);
          background: rgba(2, 5, 2, 0.8);
          border: 1px solid var(--color-border-muted);
          position: relative;
        }

        .profile-main-grid {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 20px;
          align-items: start;
        }
        @media (min-width: 640px) { .profile-main-grid { grid-template-columns: auto 1fr auto; gap: 24px; } }
        @media (max-width: 479px) {
          .profile-main-grid { grid-template-columns: 1fr; text-align: center; justify-items: center; }
        }

        /* Avatar System */
        .avatar-container { position: relative; width: clamp(80px, 15vw, 120px); }
        .avatar-frame {
          width: clamp(72px, 14vw, 110px);
          height: clamp(72px, 14vw, 110px);
          border: 2px solid var(--color-primary);
          padding: 3px;
          position: relative;
          background: #000;
        }
        .matrix-avatar {
          width: 100%; height: 100%;
          filter: sepia(1) hue-rotate(90deg) brightness(0.9);
          object-fit: cover;
        }
        .status-badge-matrix {
          background: var(--color-primary);
          color: #000;
          font-size: 8px;
          font-weight: 900;
          padding: 2px 5px;
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 4px;
          justify-content: center;
          white-space: nowrap;
        }
        @media (min-width: 480px) { .status-badge-matrix { font-size: 9px; padding: 2px 6px; } }
        .status-dot-blink {
          width: 6px; height: 6px;
          background: #000;
          border-radius: 50%;
          animation: blink 0.8s infinite;
          flex-shrink: 0;
        }

        /* Typography */
        .user-full-name { font-size: clamp(16px, 4vw, 28px); font-weight: 900; margin: 0; color: #fff; letter-spacing: clamp(0px, 0.5vw, 1px); word-break: break-word; }
        .user-handle-matrix { font-family: monospace; font-size: clamp(10px, 2.5vw, 14px); color: var(--color-primary); margin: 4px 0 12px; opacity: 0.8; word-break: break-all; }
        .user-bio-matrix { color: rgba(255,255,255,0.6); font-size: clamp(11px, 2vw, 13px); line-height: 1.6; max-width: 500px; word-break: break-word; }
        .highlight-text { color: #fff; text-shadow: 0 0 5px var(--color-primary); }

        .meta-links-matrix { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
        @media (max-width: 479px) { .meta-links-matrix { justify-content: center; } }
        .matrix-link { color: var(--color-primary); text-decoration: none; word-break: break-all; }
        .matrix-link:hover { text-decoration: underline; }

        /* Stats System */
        .stats-grid-matrix { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); gap: 10px; }
        @media (min-width: 480px) { .stats-grid-matrix { grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 12px; } }
        @media (min-width: 640px) { .stats-grid-matrix { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; } }
        .stat-box-matrix {
          background: rgba(0, 255, 65, 0.03);
          border-left: 3px solid var(--color-primary);
          padding: 8px 10px;
          position: relative;
        }
        @media (min-width: 640px) { .stat-box-matrix { padding: 12px 15px; } }
        .stat-label-matrix { font-size: 8px; color: var(--color-primary); opacity: 0.6; font-weight: bold; }
        @media (min-width: 480px) { .stat-label-matrix { font-size: 10px; } }
        .stat-value-matrix { font-size: clamp(16px, 4vw, 24px); font-weight: 900; color: #fff; }
        .stat-bar-decor { position: absolute; bottom: 0; right: 0; width: 14px; height: 14px; border-right: 1px solid var(--color-primary); border-bottom: 1px solid var(--color-primary); opacity: 0.3; }

        /* Button */
        .action-container { flex-shrink: 0; }
        .matrix-btn-large {
          background: transparent;
          border: 1px solid var(--color-primary);
          color: var(--color-primary);
          padding: 8px 12px;
          font-size: 9px;
          font-weight: bold;
          text-decoration: none;
          transition: 0.3s;
          display: inline-block;
          white-space: nowrap;
          font-family: 'JetBrains Mono', monospace;
        }
        @media (min-width: 640px) { .matrix-btn-large { padding: 10px 20px; font-size: 12px; } }
        .matrix-btn-large:hover { background: var(--color-primary); color: #000; box-shadow: 0 0 20px var(--color-primary); }

        /* On very small screens, hide action button to save space — user can click avatar link */
        @media (max-width: 479px) {
          .action-container { display: none; }
        }

        .matrix-divider { height: 1px; background: linear-gradient(90deg, var(--color-primary) 0%, transparent 100%); margin: 18px 0; opacity: 0.2; }
        @media (min-width: 640px) { .matrix-divider { margin: 25px 0; } }
        
        .org-tag { font-size: 8px; border: 1px solid var(--color-primary); padding: 2px 4px; margin-left: 6px; vertical-align: middle; }

        /* header-meta wraps on mobile */
        .header-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
      `}</style>
    </div>
  );
}

function MetaItem({ icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
      <span style={{ filter: 'grayscale(1) brightness(2)' }}>{icon}</span>
      <span>{text}</span>
    </div>
  );
}