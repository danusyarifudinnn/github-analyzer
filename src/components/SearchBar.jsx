import { useState } from 'react';

export default function SearchBar({ onSearch, isLoading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full search-form-terminal"
    >
      <div className="relative flex items-center gap-3">
        {/* Search Icon: Green Tint */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-60">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-primary, #00ff41)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        {/* Input: Terminal Style */}
        <input
          id="github-username-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ENTER_TARGET_USERNAME..."
          disabled={isLoading}
          className="matrix-input"
        />

        {/* Submit Button: Cyberpunk Style */}
        <button
          id="search-submit-btn"
          type="submit"
          disabled={isLoading || !input.trim()}
          className={`matrix-submit-btn ${isLoading ? 'loading' : ''}`}
        >
          {isLoading ? (
            <>
              <span className="spinner-mini" />
              TRACE_IN_PROGRESS...
            </>
          ) : (
            <>
              <span className="btn-prefix">{'>'}</span>
              ANALYZE
            </>
          )}
        </button>
      </div>

      <style>{`
        .search-form-terminal {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .matrix-input {
          background: rgba(0, 255, 65, 0.03) !important;
          border: 1px solid rgba(0, 255, 65, 0.2) !important;
          border-radius: 4px !important; /* Kotak lebih pro daripada rounded */
          color: #fff !important;
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 13px !important;
          padding: 14px 14px 14px 46px !important;
          outline: none !important;
          transition: all 0.3s ease !important;
          width: 100%;
          letter-spacing: 1px;
        }

        .matrix-input:focus {
          border-color: #00ff41 !important;
          background: rgba(0, 255, 65, 0.07) !important;
          box-shadow: 0 0 15px rgba(0, 255, 65, 0.1) !important;
        }

        .matrix-submit-btn {
          background: transparent !important;
          border: 1px solid #00ff41 !important;
          border-radius: 4px !important;
          color: #00ff41 !important;
          cursor: pointer;
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 12px !important;
          font-weight: 600;
          padding: 14px 24px !important;
          white-space: nowrap;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          letter-spacing: 2px;
        }

        .matrix-submit-btn:hover:not(:disabled) {
          background: #00ff41 !important;
          color: #000 !important;
          box-shadow: 0 0 20px rgba(0, 255, 65, 0.4);
          transform: translateY(-1px);
        }

        .matrix-submit-btn:disabled {
          border-color: rgba(0, 255, 65, 0.2) !important;
          color: rgba(0, 255, 65, 0.2) !important;
          cursor: not-allowed;
        }

        .btn-prefix {
          font-weight: 900;
        }

        .spinner-mini {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0, 255, 65, 0.2);
          border-top: 2px solid #00ff41;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Mobile Adjustments */
        @media (max-width: 640px) {
          .matrix-submit-btn {
            padding: 12px 12px !important;
            font-size: 10px !important;
            letter-spacing: 1px;
          }
          .matrix-input {
            font-size: 12px !important;
            padding: 12px 12px 12px 40px !important;
            letter-spacing: 0.5px;
          }
        }
        @media (max-width: 380px) {
          .matrix-submit-btn {
            font-size: 9px !important;
            padding: 10px 10px !important;
            gap: 5px;
          }
          .matrix-input { font-size: 11px !important; }
        }
      `}</style>
    </form>
  );
}