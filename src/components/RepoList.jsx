import React, { useMemo } from 'react';
import RepoCard from './RepoCard';

export default function RepoList({ 
  repos = [], 
  searchTerm, 
  setSearchTerm, 
  filterLang, 
  setFilterLang 
}) {
  
  // 1. Logic untuk deteksi daftar bahasa yang tersedia
  const uniqueLanguages = useMemo(() => {
    const langs = repos
      .map(repo => repo.language)
      .filter(lang => lang !== null && lang !== undefined);
    return [...new Set(langs)].sort();
  }, [repos]);

  // 2. CORE LOGIC: Filter data berdasarkan search & language
  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      // Cek apakah nama repo mengandung kata kunci search
      const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Cek apakah bahasa sesuai dengan dropdown
      const matchesLang = filterLang === "All" || repo.language === filterLang;
      
      return matchesSearch && matchesLang;
    });
  }, [repos, searchTerm, filterLang]);

  return (
    <div className="repo-section-container">
      
      {/* HEADER NAVIGATION */}
      <div className="repo-header-nav">
        <div className="nav-left">
          <span className="nav-indicator">DIRECTORY</span>
          <h2 className="nav-title">REPOSITORY_INDEX</h2>
          <div className="status-badge">
            <span className="pulse-dot"></span>
            LIVE_DATA: {filteredRepos.length} NODES
          </div>
        </div>

        <div className="nav-right">
          <div className="search-wrapper">
            <span className="search-icon">⌥</span>
            <input 
              type="text" 
              placeholder="SEARCH_REPOS..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="nav-input"
            />
          </div>

          <div className="filter-wrapper">
            <select 
              value={filterLang} 
              onChange={(e) => setFilterLang(e.target.value)}
              className="nav-select"
            >
              <option value="All">ALL_LANGUAGES</option>
              {uniqueLanguages.map(lang => (
                <option key={lang} value={lang}>{lang.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* GRID LAYOUT: Sekarang mapping dari filteredRepos */}
      <div className="repo-grid-layout">
        {filteredRepos.length > 0 ? (
          filteredRepos.map((repo, index) => (
            <RepoCard key={repo.id} repo={repo} rank={index + 1} />
          ))
        ) : (
          <div className="no-data-msg">
            {searchTerm || filterLang !== "All" 
              ? `NO_RESULTS_FOUND_FOR: "${searchTerm || filterLang}"`
              : "INITIALIZING_DATA_STREAM..."}
          </div>
        )}
      </div>

      <style>{`
        .repo-section-container {
          margin-top: 40px;
          padding: 0 var(--p-gutter, 16px) 60px var(--p-gutter, 16px);
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .repo-header-nav {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(0, 255, 65, 0.1);
          margin-bottom: 40px;
          gap: 20px;
          flex-wrap: wrap;
        }

        .nav-left { display: flex; flex-direction: column; gap: 4px; }
        .nav-indicator { font-size: 10px; color: var(--color-primary); letter-spacing: 3px; opacity: 0.6; }
        .nav-title { font-family: 'JetBrains Mono', monospace; font-size: clamp(16px, 4vw, 24px); font-weight: 800; color: #fff; margin: 0; }

        .status-badge {
          display: flex; align-items: center; gap: 8px; font-size: 10px; color: var(--color-primary);
          background: rgba(0, 255, 65, 0.05); padding: 4px 10px; border-radius: 2px; margin-top: 8px;
          border: 1px solid rgba(0, 255, 65, 0.1); font-family: monospace;
        }

        .pulse-dot { width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; animation: pulse 1.5s infinite; }

        .nav-right { display: flex; gap: 10px; flex-wrap: wrap; }
        .search-wrapper, .filter-wrapper { 
          background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.1); 
          transition: 0.2s; position: relative; min-width: 0;
        }
        .search-wrapper:focus-within, .filter-wrapper:hover { border-color: var(--color-primary); }

        .search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--color-primary); font-size: 12px; opacity: 0.7; }

        .nav-input { background: transparent; border: none; color: #fff; padding: 10px 12px 10px 32px; font-family: 'JetBrains Mono', monospace; font-size: 11px; width: 100%; min-width: 0; outline: none; box-sizing: border-box; }
        .nav-select { background: transparent; border: none; color: #fff; padding: 10px 30px 10px 12px; font-family: 'JetBrains Mono', monospace; font-size: 11px; outline: none; cursor: pointer; appearance: none; width: 100%; }

        .filter-wrapper::after {
          content: '▼'; font-size: 8px; color: var(--color-primary); position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none;
        }

        .nav-select option { background: #0a0a0a; color: #fff; }

        .repo-grid-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 560px) { .repo-grid-layout { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; } }
        @media (min-width: 1024px) { .repo-grid-layout { gap: 25px; } }

        .no-data-msg { 
          grid-column: 1 / -1; text-align: center; padding: 120px 0; 
          color: rgba(0, 255, 65, 0.4); font-family: 'JetBrains Mono', monospace; 
          border: 1px dashed rgba(0, 255, 65, 0.1); font-size: 12px;
        }

        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }

        @media (max-width: 640px) {
          .repo-header-nav { flex-direction: column; align-items: flex-start; gap: 14px; }
          .nav-right { width: 100%; flex-direction: column; }
          .search-wrapper { width: 100%; }
          .filter-wrapper { width: 100%; }
          .nav-input { width: 100%; }
          .nav-select { width: 100%; box-sizing: border-box; }
        }
      `}</style>
    </div>
  );
}