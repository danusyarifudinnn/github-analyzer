import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * MATRIX COLOR PALETTE 
 * Konsisten dengan tema Analyzer_OS
 */
const MATRIX_PALETTE = [
  '#00ff41', // Primary Neon
  '#008f11', // Matrix Darker
  '#003b0f', // Deep Kernel
  '#00ff9c', // Teal
  '#adff2f', // Acid Green
  '#005a00', // Forest Green
];

export default function LanguageChart({ languages }) {
  if (!languages || Object.keys(languages).length === 0) return null;

  const entries = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const total = entries.reduce((s, [, v]) => s + v, 0);
  const labels = entries.map(([lang]) => lang);
  const data = entries.map(([, count]) => count);
  const colors = labels.map((_, i) => MATRIX_PALETTE[i % MATRIX_PALETTE.length]);

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors.map(c => c + '77'), 
        borderColor: colors,
        borderWidth: 1,
        hoverBorderWidth: 3,
        hoverBorderColor: '#ffffff',
        hoverOffset: 15,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '78%',
    layout: {
      // FIX: Kasih space ekstra di semua sisi dalam canvas
      padding: {
        top: 35,
        bottom: 35,
        left: 10,
        right: 10
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0, 10, 0, 0.95)',
        titleFont: { family: 'JetBrains Mono', size: 13, weight: 'bold' },
        bodyFont: { family: 'JetBrains Mono', size: 12 },
        borderColor: '#00ff41',
        borderWidth: 1,
        displayColors: false,
        padding: 12,
        cornerRadius: 0,
        // FIX POSISI: Paksa tooltip muncul di area tengah-atas target 
        // biar gak kepotong pinggir kiri/kanan
        position: 'nearest',
        yAlign: 'bottom', 
        caretPadding: 20,
        callbacks: {
          label: (ctx) => {
            const pct = ((ctx.parsed / total) * 100).toFixed(1);
            return ` > DATA_NODE: ${ctx.parsed} UNIT [${pct}%]`;
          },
        },
      },
    },
  };

  return (
    <div className="language-chart-matrix-container">
      <div className="matrix-chart-layout">
        
        {/* CHART VISUALIZER */}
        <div className="canvas-container-matrix">
          <Doughnut data={chartData} options={options} />
          <div className="center-hologram">
            <span className="stats-num text-glow">{Object.keys(languages).length}</span>
            <span className="stats-label">SYSTEM_STACK</span>
          </div>
        </div>

        {/* DATA LEGEND GRID */}
        <div className="legend-matrix-grid">
          {entries.map(([lang, count], i) => {
            const pct = ((count / total) * 100).toFixed(1);
            const color = MATRIX_PALETTE[i % MATRIX_PALETTE.length];
            return (
              <div key={lang} className="legend-item-matrix">
                <div className="item-header">
                  <span className="lang-name">{'>'} {lang}</span>
                  <span className="lang-pct">[{pct}%]</span>
                </div>
                <div className="matrix-progress-bar">
                  <div 
                    className="matrix-progress-fill" 
                    style={{ 
                      width: `${pct}%`, 
                      backgroundColor: color,
                      boxShadow: `0 0 12px ${color}88`
                    }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .language-chart-matrix-container {
          padding: 15px;
          position: relative;
          z-index: 50; /* Naikkan layer */
          overflow: visible !important;
        }

        .matrix-chart-layout {
          display: flex;
          align-items: center;
          gap: 40px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .canvas-container-matrix {
          position: relative;
          width: clamp(160px, 40vw, 240px);
          height: clamp(160px, 40vw, 240px);
          flex-shrink: 0;
          overflow: visible !important;
        }

        /* Memastikan elemen canvas tidak memotong tooltip */
        .canvas-container-matrix canvas {
          overflow: visible !important;
        }

        .center-hologram {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .center-hologram .stats-num {
          font-size: 38px;
          font-weight: 900;
          color: #fff;
          line-height: 1;
        }

        .center-hologram .stats-label {
          font-size: 9px;
          letter-spacing: 2px;
          color: #00ff41;
          opacity: 0.6;
          margin-top: 5px;
        }

        .legend-matrix-grid {
          flex: 1;
          min-width: 0;
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          width: 100%;
        }
        @media (min-width: 480px) { .legend-matrix-grid { min-width: 200px; } }

        @media (min-width: 1024px) {
          .legend-matrix-grid { grid-template-columns: 1fr 1fr; gap: 15px 30px; }
        }
        @media (max-width: 479px) {
          .matrix-chart-layout { gap: 20px; }
          .canvas-container-matrix { width: clamp(130px, 50vw, 180px); height: clamp(130px, 50vw, 180px); }
        }

        .legend-item-matrix {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 0.5px;
        }

        .lang-name { color: #fff; }
        .lang-pct { color: #00ff41; opacity: 0.7; }

        .matrix-progress-bar {
          height: 3px;
          background: rgba(0, 255, 65, 0.05);
          border: 1px solid rgba(0, 255, 65, 0.1);
          overflow: hidden;
        }

        .matrix-progress-fill {
          height: 100%;
          transition: width 1.5s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .text-glow {
          text-shadow: 0 0 10px #00ff41, 0 0 20px rgba(0, 255, 65, 0.3);
        }
      `}</style>
    </div>
  );
}