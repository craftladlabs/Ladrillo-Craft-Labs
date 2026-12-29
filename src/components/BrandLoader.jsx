/**
 * BrandLoader
 * Fullscreen Cyber Lime (#B8FF2C) startup & button-click transition overlay
 * featuring the exact uploaded blue CLL logo mark.
 */
export function BrandLoader({ phase, runId }) {
  return (
    <div
      className="cll-loader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8"
      data-phase={phase}
      aria-hidden={phase === 'idle'}
      role="status"
      aria-live="polite"
    >
      <div key={runId} className="cll-loader-logo flex flex-col items-center gap-6 px-6">
        <img
          src="/cll-logo-blue.png"
          alt="CLL — craftladlabs"
          className="w-[220px] sm:w-[300px] md:w-[340px] h-auto select-none pointer-events-none"
        />

        <div className="w-[180px] sm:w-[220px] h-[3px] bg-[#1E40FF]/20 overflow-hidden">
          <div className="cll-loader-progress w-full h-full bg-[#1E40FF]" />
        </div>

        <span className="font-brand text-[20px] sm:text-[24px] text-[#1E40FF]">
          craftladlabs
        </span>
      </div>
    </div>
  );
}
