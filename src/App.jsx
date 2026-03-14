import { useState, useCallback, useEffect, useRef } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import TopRepo from './components/TopRepo';
import LanguageChart from './components/LanguageChart';
import RepoList from './components/RepoList';
import {
  ProfileSkeleton,
  TopRepoSkeleton,
  ChartSkeleton,
  RepoListSkeleton,
} from './components/Skeletons';
import {
  fetchUserProfile,
  fetchUserRepos,
  aggregateLanguages,
  getTopRepo,
  getSortedRepos,
} from './services/githubApi';

// ─── MATRIX RAIN ENGINE (ADAPTIVE & NEURAL) ────────────────────
const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#%&*+-<>';
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    const drops = new Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const isWhite = Math.random() > 0.98;
        ctx.fillStyle = isWhite ? '#fff' : '#00ff41';
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0, zIndex: -1,
        opacity: 0.2, filter: 'blur(0.5px)'
      }}
    />
  );
};

const CornerFrame = () => (
  <>
    <div className="corner corner-tl" />
    <div className="corner corner-tr" />
    <div className="corner corner-bl" />
    <div className="corner corner-br" />
  </>
);

// ─── MAIN APPLICATION (KERNEL V4.2.0) ────────────────────────────
export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLang, setFilterLang] = useState("All");
  const [languages, setLanguages] = useState({});
  const [topRepo, setTopRepo] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [logs, setLogs] = useState([
    'Initializing G-Analyzer Kernel v4.2.0...',
    'Loading neural modules...',
    'System Status: ONLINE',
    'Awaiting target...'
  ]);

  // Clock Update
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Idle Log Simulation
  useEffect(() => {
    const idlePool = [
      'Scanning nodes...', 
      'API Cache stable.', 
      'Monitoring GH events...', 
      'No intrusions detected.', 
      'Optimizing neural path...', 
      'Uplink steady.'
    ];
    const logInterval = setInterval(() => {
      if (!isLoading) {
        setLogs(prev => [
          ...prev.slice(-8), 
          `[IDLE] ${idlePool[Math.floor(Math.random() * idlePool.length)]}`
        ]);
      }
    }, 8000);
    return () => clearInterval(logInterval);
  }, [isLoading]);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev.slice(-8), `[${timestamp}] ${msg}`]);
  };

  const handleSearch = useCallback(async (username) => {
    if (!username) return;
    setIsLoading(true);
    setError(null);
    addLog(`INIT_TRACE: target => "${username}"`);

    try {
      const [userProfile, userRepos] = await Promise.all([
        fetchUserProfile(username),
        fetchUserRepos(username),
      ]);

      const sorted = getSortedRepos(userRepos);
      const langs = aggregateLanguages(userRepos);
      const top = getTopRepo(userRepos);

      setUser(userProfile);
      setRepos(sorted);
      setLanguages(langs);
      setTopRepo(top);
      addLog(`DECRYPTION: SUCCESSFUL - ${username.toUpperCase()}`);
    } catch (err) {
      setError(err.message || 'TARGET_UNREACHABLE');
      addLog(`ERROR: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const hasResults = user && !isLoading;

  return (
    <div className={`app-container ${!hasResults ? 'locked-screen' : ''}`}>
      <MatrixBackground />
      <div className="scanline" />

      {/* ─── NAVIGATION ─── */}
      <nav className="nav-bar">
        <div className="nav-left">
          <div className="text-glow logo">ANALYZER_OS</div>
          <div className="nav-status-label">
            STATUS: <span className="blink-text">ENCRYPTED_UPLINK</span>
          </div>
        </div>

        <div className="nav-right">
          <div className="time-display">
            <div className="time-val">{currentTime.toLocaleTimeString([], { hour12: false })}</div>
            <div className="date-val">
              {currentTime.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
            </div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {/* ─── HEADER GRID ─── */}
        <div className="header-grid">
          <div className="matrix-card search-module">
            <CornerFrame />
            <div className="card-header">
              <span className="label-tag">// CMD: TARGET_ACQUISITION</span>
            </div>
            <div className="search-inner">
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
              <div className="suggested-nodes">
                <span className="nodes-label">SUGGESTED_NODES:</span>
                {['gaearon', 'tj', 'torvalds'].map(t => (
                  <button key={t} onClick={() => handleSearch(t)} className="matrix-btn node-btn">
                    {t}.sh
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="matrix-card console-module hide-mobile">
            <CornerFrame />
            <div className="console-header">KERNEL_LOG_OUTPUT</div>
            <div className="console-body">
              {logs.map((log, i) => (
                <div key={i} className={`log-line ${i === logs.length - 1 ? 'latest' : ''}`}>
                  {'>'} {log}
                </div>
              ))}
              <div className="cursor-block" />
            </div>
          </div>
        </div>

        {/* ─── RESULT CONTAINER ─── */}
        <div className="result-area">
          {isLoading && (
            <div className="stagger-view">
              <ProfileSkeleton />
              <div className="stats-split-skeleton">
                <TopRepoSkeleton />
                <ChartSkeleton />
              </div>
              <RepoListSkeleton />
            </div>
          )}

          {error && (
            <div className="matrix-card error-card">
              <div className="error-icon">!! FATAL ERROR !!</div>
              <h2 className="error-title">TARGET_LOST_IN_TRANSMISSION</h2>
              <div className="error-divider" />
              <p className="error-msg">DIAGNOSTIC: {error}</p>
              <button className="reboot-btn" onClick={() => window.location.reload()}>SYSTEM_REBOOT</button>
            </div>
          )}

          {hasResults && (
            <div className="results-wrapper">
              {/* Profile Section */}
              <section className="profile-section section-gap">
                <div className="matrix-card no-padding overflow-hidden">
                  <ProfileCard user={user} />
                </div>
              </section>

              {/* Stats Grid */}
              <section className="stats-grid section-gap">
                <div className="matrix-card">
                  <CornerFrame />
                  <div className="module-label">[01] PRIMARY_ASSET_RECON</div>
                  <div className="module-content">
                    <TopRepo repo={topRepo} />
                  </div>
                </div>
                
                <div className="matrix-card">
                  <CornerFrame />
                  <div className="module-label">[02] NEURAL_LANGUAGE_MAP</div>
                  <div className="module-content">
                    <LanguageChart languages={languages} />
                  </div>
                </div>
              </section>

              {/* Repository Index */}
              {/* Repository Index */}
          <section className="repo-section section-gap">
            <div className="matrix-card no-padding overflow-hidden">
              <div className="repo-index-header">
                <span className="text-glow">{'>'} REPOSITORY_DIRECTORY_INDEX</span>
                <div className="badge">TOTAL_ENTRIES: {repos.length}</div>
              </div>
              
              {/* INI YANG HARUS DIUPDATE: Oper semua props-nya */}
              <RepoList 
                repos={repos} 
                searchTerm={searchTerm} 
                setSearchTerm={setSearchTerm} 
                filterLang={filterLang} 
                setFilterLang={setFilterLang} 
              />
            </div>
          </section>
          </div>
          )}

          {!hasResults && !isLoading && !error && (
            <div className="standby-screen">
              <div className="standby-icon">🖳</div>
              <div className="text-glow standby-text">SYSTEM_STANDBY</div>
              <div className="standby-sub">Encryption: AES-512 | Layer: 7 (Neural) | Network: Secured</div>
            </div>
          )}
        </div>
      </main>

      <footer className="main-footer">
        <div className="footer-line">
          <span>BRANCH: STABLE-V4.2.0</span>
          <span>LATENCY: 24ms</span>
          <span className="hide-mobile">NODE: SURABAYA_INTEL_03</span>
        </div>
        <div className="footer-copy">© 2026 ANALYZER_OS. ALL PRIVILEGES RESERVED.</div>
      </footer>

      <style>{`
        /* ─── THEME CONFIG ─── */
        :root {
          --color-primary: #00ff41;
          --color-bg: #000;
          --color-border: rgba(0, 255, 65, 0.3);
          --color-border-muted: rgba(0, 255, 65, 0.1);
          --color-card-bg: rgba(2, 5, 2, 0.9);
          --p-gutter: 16px;
          --p-card: 18px;
        }

        @media (min-width: 640px)  { :root { --p-gutter: 24px; --p-card: 22px; } }
        @media (min-width: 1024px) { :root { --p-gutter: 45px; --p-card: 30px; } }

        /* ─── BASE LAYOUT ─── */
        .app-container {
          min-height: 100vh;
          background: var(--color-bg);
          color: var(--color-primary);
          font-family: 'JetBrains Mono', monospace;
          position: relative;
        }

        /* locked-screen only applies on standby (no results) */
        .locked-screen { height: 100vh; overflow: hidden; }

        .scanline {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 255, 65, 0.03) 50%);
          background-size: 100% 4px; pointer-events: none; z-index: 1000;
        }

        /* ─── NAVIGATION ─── */
        .nav-bar {
          min-height: 50px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px var(--p-gutter);
          background: rgba(0,0,0,0.95);
          border-bottom: 1px solid var(--color-border);
          position: sticky; top: 0; z-index: 500;
          gap: 10px;
          flex-wrap: wrap;
        }
        @media (min-width: 640px) { .nav-bar { min-height: 60px; padding: 0 var(--p-gutter); flex-wrap: nowrap; } }

        .nav-left { display: flex; align-items: center; min-width: 0; flex: 1 1 auto; flex-wrap: wrap; gap: 8px; }
        .logo {
          font-size: clamp(14px, 4vw, 22px);
          font-weight: 900;
          letter-spacing: clamp(1px, 2vw, 5px);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .nav-status-label {
          font-size: 9px; opacity: 0.7;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        /* Hide status label on very small screens */
        @media (max-width: 479px) { .nav-status-label { display: none; } }

        .nav-right { flex-shrink: 0; }
        .time-display { text-align: right; }
        .time-val { font-size: clamp(12px, 3.5vw, 20px); font-weight: bold; }
        .date-val { font-size: 8px; opacity: 0.5; letter-spacing: 1px; }
        /* Hide date on very small screens */
        @media (max-width: 479px) { .date-val { display: none; } }

        /* ─── GRID SYSTEMS ─── */
        .main-content {
          max-width: 1300px;
          margin: 0 auto;
          padding: var(--p-gutter);
        }

        .header-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: 32px;
        }
        @media (min-width: 1024px) {
          .header-grid { grid-template-columns: 1fr 450px; gap: 30px; margin-bottom: 50px; }
        }

        .matrix-card {
          background: var(--color-card-bg);
          border: 1px solid var(--color-border-muted);
          position: relative;
          padding: var(--p-card);
          transition: all 0.3s ease;
        }
        .matrix-card:hover { border-color: var(--color-border); box-shadow: 0 0 20px rgba(0,255,65,0.05); }
        .no-padding { padding: 0; }
        .section-gap { margin-bottom: 28px; }
        @media (min-width: 768px) { .section-gap { margin-bottom: 45px; } }

        /* ─── CONSOLE MODULE ─── */
        .console-header { font-size: 12px; font-weight: bold; margin-bottom: 15px; opacity: 0.6; }
        .console-body {
          background: rgba(0,0,0,0.5);
          height: 140px;
          padding: 10px;
          font-size: 11px;
          overflow: hidden;
          border-left: 2px solid var(--color-border);
        }
        .log-line { margin-bottom: 4px; opacity: 0.5; }
        .log-line.latest { opacity: 1; color: #fff; }
        .cursor-block { width: 8px; height: 12px; background: var(--color-primary); display: inline-block; animation: blink 1s infinite; }

        /* ─── SEARCH MODULE ─── */
        .label-tag { font-size: 11px; opacity: 0.5; margin-bottom: 15px; display: block; }
        .suggested-nodes { margin-top: 20px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .nodes-label { font-size: 10px; opacity: 0.4; }

        /* ─── STATS & CONTENT ─── */
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 768px) { .stats-grid { grid-template-columns: 1fr 1fr; gap: 30px; } }

        .module-label {
          font-size: 12px;
          font-weight: bold;
          border-bottom: 1px solid var(--color-border-muted);
          padding-bottom: 12px;
          margin-bottom: 20px;
          letter-spacing: 1px;
        }
        @media (min-width: 640px) { .module-label { font-size: 13px; padding-bottom: 15px; margin-bottom: 25px; } }

        .repo-index-header {
          background: rgba(0, 255, 65, 0.05);
          padding: 14px var(--p-card);
          border-bottom: 1px solid var(--color-border-muted);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .repo-index-header .text-glow {
          font-size: clamp(10px, 2.5vw, 14px);
          word-break: break-word;
        }
        @media (min-width: 640px) { .repo-index-header { padding: 20px var(--p-card); } }

        /* ─── UI COMPONENTS ─── */
        .corner { position: absolute; width: 12px; height: 12px; border-color: var(--color-primary); z-index: 5; }
        .corner-tl { top: -1px; left: -1px; border-top: 2px solid; border-left: 2px solid; }
        .corner-tr { top: -1px; right: -1px; border-top: 2px solid; border-right: 2px solid; }
        .corner-bl { bottom: -1px; left: -1px; border-bottom: 2px solid; border-left: 2px solid; }
        .corner-br { bottom: -1px; right: -1px; border-bottom: 2px solid; border-right: 2px solid; }

        .matrix-btn {
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-primary);
          padding: 5px 10px;
          font-size: 10px;
          cursor: pointer;
          text-transform: uppercase;
          font-family: 'JetBrains Mono', monospace;
          white-space: nowrap;
        }
        .matrix-btn:hover { background: var(--color-primary); color: #000; box-shadow: 0 0 10px var(--color-primary); }

        .badge {
          background: var(--color-primary); color: #000;
          font-size: 9px; font-weight: 900; padding: 2px 8px;
          white-space: nowrap;
        }
        .text-glow { text-shadow: 0 0 10px var(--color-primary); }
        .blink-text { animation: blink 1.5s infinite; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

        /* ─── STANDBY & ERROR ─── */
        .standby-screen {
          height: 60vh;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0.4;
          text-align: center;
          padding: 20px;
        }
        .standby-icon { font-size: clamp(40px, 10vw, 70px); margin-bottom: 20px; }
        .standby-text { font-size: clamp(14px, 4vw, 24px); letter-spacing: clamp(2px, 2vw, 10px); }
        .standby-sub { font-size: 9px; margin-top: 15px; opacity: 0.7; max-width: 320px; line-height: 1.6; }

        .error-card { border-color: #ff003c !important; text-align: center; padding: clamp(24px, 5vw, 50px); }
        .error-icon { color: #ff003c; font-weight: bold; margin-bottom: 10px; font-size: 12px; }
        .error-title { font-size: clamp(12px, 3vw, 18px); word-break: break-all; }
        .error-msg { font-size: clamp(10px, 2vw, 13px); word-break: break-word; }
        .error-divider { height: 1px; background: #ff003c; width: 100px; margin: 20px auto; opacity: 0.3; }
        .reboot-btn { margin-top: 25px; border-color: #ff003c; color: #ff003c; background: transparent; padding: 10px 20px; cursor: pointer; font-family: 'JetBrains Mono', monospace; }
        .reboot-btn:hover { background: #ff003c; color: #fff; }

        /* ─── SKELETON SPLIT ─── */
        .stats-split-skeleton {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        @media (min-width: 768px) { .stats-split-skeleton { grid-template-columns: 1fr 1fr; } }

        .main-footer {
          margin-top: 60px;
          padding: 30px var(--p-gutter);
          border-top: 1px solid var(--color-border-muted);
          text-align: center;
          font-size: 10px;
          opacity: 0.5;
        }
        .footer-line {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 10px;
          letter-spacing: 1px;
          flex-wrap: wrap;
        }
        @media (min-width: 640px) { .footer-line { gap: 40px; letter-spacing: 2px; } }
        .footer-copy { font-size: 9px; opacity: 0.6; }

        .hide-mobile { display: none !important; }
        @media (min-width: 768px) { .hide-mobile { display: block !important; } }
      `}</style>
    </div>
  );
}