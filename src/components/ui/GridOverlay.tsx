export function GridOverlay() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-[0.15]">
      {/* Primary CSS Grid Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Secondary Larger Grid */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '200px 200px',
        }}
      />
      {/* Technical coordinate labels */}
      <div className="absolute top-8 left-8 text-secondary font-sans text-xs tracking-widest uppercase">
        SEC_01 // SYSTEM.READY
      </div>
      <div className="absolute top-8 right-8 text-secondary font-sans text-xs tracking-widest uppercase text-right">
        X_36.1749 <br /> Y_-86.7676
      </div>
      <div className="absolute bottom-8 left-8 text-secondary font-sans text-xs tracking-widest uppercase">
        NEXUS_OS // V1.0.0
      </div>
      <div className="absolute bottom-8 right-8 text-secondary font-sans text-xs tracking-widest uppercase text-right">
        CONNECTION: SECURE
      </div>
    </div>
  );
}
