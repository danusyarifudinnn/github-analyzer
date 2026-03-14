const SkeletonBox = ({ width = '100%', height = '20px', style = {} }) => (
  <div
    className="skeleton"
    style={{ width, height, borderRadius: '6px', ...style }}
  />
);

const SkeletonCircle = ({ size = '96px' }) => (
  <div
    className="skeleton"
    style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0 }}
  />
);

export function ProfileSkeleton() {
  return (
    <div className="glass-card" style={{ padding: '28px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <SkeletonCircle size="96px" />
        <div style={{ flex: 1, minWidth: '180px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <SkeletonBox width="60%" height="24px" />
          <SkeletonBox width="35%" height="16px" />
          <SkeletonBox width="80%" height="14px" />
          <SkeletonBox width="65%" height="14px" />
        </div>
      </div>
      <div style={{ height: '1px', background: '#21262d', margin: '0 0 20px 0' }} />
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} style={{ flex: 1, minWidth: '80px', background: '#0d1117', border: '1px solid #30363d', borderRadius: '10px', padding: '14px 16px' }}>
            <SkeletonBox height="10px" width="60%" style={{ marginBottom: '8px' }} />
            <SkeletonBox height="22px" width="80%" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TopRepoSkeleton() {
  return (
    <section>
      <SkeletonBox height="22px" width="220px" style={{ marginBottom: '14px' }} />
      <div style={{
        background: 'rgba(22,27,34,0.8)',
        border: '1px solid #30363d',
        borderRadius: '14px',
        padding: '24px',
      }}>
        <SkeletonBox height="22px" width="55%" style={{ marginBottom: '12px' }} />
        <SkeletonBox height="14px" width="80%" style={{ marginBottom: '6px' }} />
        <SkeletonBox height="14px" width="60%" style={{ marginBottom: '20px' }} />
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonBox key={i} height="14px" width="80px" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ChartSkeleton() {
  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <SkeletonBox height="22px" width="160px" style={{ marginBottom: '20px' }} />
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
        <SkeletonCircle size="180px" />
        <div style={{ flex: 1, minWidth: '160px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SkeletonCircle size="10px" />
              <SkeletonBox height="12px" width={`${60 - i * 8}%`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RepoListSkeleton() {
  return (
    <section>
      <SkeletonBox height="22px" width="160px" style={{ marginBottom: '16px' }} />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '14px',
      }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="glass-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <SkeletonBox height="16px" width="65%" />
            <SkeletonBox height="12px" width="100%" />
            <SkeletonBox height="12px" width="80%" />
            <div style={{ display: 'flex', gap: '14px', marginTop: '4px' }}>
              <SkeletonBox height="10px" width="50px" />
              <SkeletonBox height="10px" width="40px" />
              <SkeletonBox height="10px" width="40px" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
