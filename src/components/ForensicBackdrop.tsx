export function ForensicBackdrop({
  variant = "grid",
  dark = false,
}: {
  variant?: "hero" | "grid" | "nodes";
  dark?: boolean;
}) {
  const strokeColor = dark ? "#ffffff" : "#0f172a";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle Calibrated Document Grid */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: dark ? 0.06 : 0.045 }}
      >
        <defs>
          <pattern
            id={`forensic-grid-${variant}-${dark ? "d" : "l"}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#forensic-grid-${variant}-${dark ? "d" : "l"})`}
        />
      </svg>

      {/* Hero Variant: Ridge Lines + Digital Nodes + Reticle + Cinematic Scan Sweep */}
      {variant === "hero" && (
        <>
          {/* Right-side subtle fingerprint ridge lines */}
          <svg
            viewBox="0 0 360 360"
            fill="none"
            className="absolute -right-12 -top-8 w-[380px] h-[380px] text-text-primary opacity-[0.06]"
          >
            <g
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              className="animate-forensic-reticle"
            >
              <path d="M180 60c66 0 120 54 120 120s-54 120-120 120" />
              <path d="M180 84c53 0 96 43 96 96s-43 96-96 96-96-43-96-96" />
              <path d="M180 108c40 0 72 32 72 72s-32 72-72 72-72-32-72-72" />
              <path d="M180 132c26.5 0 48 21.5 48 48s-21.5 48-48 48-48-21.5-48-48" />
              <path d="M180 156c13.3 0 24 10.7 24 24s-10.7 24-24 24" />
              {/* Precision crosshair ticks */}
              <line x1="180" y1="36" x2="180" y2="52" />
              <line x1="180" y1="308" x2="180" y2="324" />
              <line x1="36" y1="180" x2="52" y2="180" />
              <line x1="308" y1="180" x2="324" y2="180" />
            </g>
          </svg>

          {/* Left-bottom subtle digital forensic nodes */}
          <svg
            viewBox="0 0 320 180"
            fill="none"
            className="absolute left-4 bottom-2 w-[300px] h-[160px] text-text-primary opacity-[0.07]"
          >
            <path
              d="M24 140 L92 94 L168 118 L244 58 L296 82"
              stroke="currentColor"
              strokeWidth="1.2"
              className="animate-forensic-dash"
            />
            <circle cx="24" cy="140" r="3" fill="currentColor" />
            <circle cx="92" cy="94" r="3" fill="currentColor" className="animate-df-node" />
            <circle cx="168" cy="118" r="3" fill="currentColor" />
            <circle
              cx="244"
              cy="58"
              r="3.5"
              fill="currentColor"
              className="animate-df-node"
              style={{ animationDelay: "0.8s" }}
            />
            <circle cx="296" cy="82" r="2.5" fill="currentColor" />
          </svg>

          {/* Cinematic Spy Optical Scan Beam */}
          <div className="animate-forensic-scan-y absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-text-primary/[0.04] to-transparent border-b border-text-primary/[0.12]" />
        </>
      )}

      {/* Grid Variant: Page Headers (Calibration Crosshairs + Subtle Scan) */}
      {variant === "grid" && (
        <>
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="absolute right-8 top-1/2 -translate-y-1/2 w-52 h-52 text-text-primary opacity-[0.055]"
          >
            <circle
              cx="120"
              cy="120"
              r="84"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="animate-forensic-dash"
            />
            <circle
              cx="120"
              cy="120"
              r="46"
              stroke="currentColor"
              strokeWidth="1"
              className="animate-forensic-reticle"
            />
            <line x1="120" y1="20" x2="120" y2="52" stroke="currentColor" strokeWidth="1" />
            <line x1="120" y1="188" x2="120" y2="220" stroke="currentColor" strokeWidth="1" />
            <line x1="20" y1="120" x2="52" y2="120" stroke="currentColor" strokeWidth="1" />
            <line x1="188" y1="120" x2="220" y2="120" stroke="currentColor" strokeWidth="1" />
          </svg>
          <div className="animate-forensic-scan-y absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-text-primary/[0.03] to-transparent border-b border-text-primary/[0.08]" />
        </>
      )}

      {/* Nodes Variant: Standards & Dark CTA Banner */}
      {variant === "nodes" && (
        <>
          <svg
            viewBox="0 0 400 160"
            fill="none"
            className={`absolute right-0 bottom-0 w-96 h-40 ${
              dark ? "text-on-primary opacity-[0.12]" : "text-text-primary opacity-[0.06]"
            }`}
          >
            <path
              d="M40 120 L120 64 L210 92 L295 38 L370 72"
              stroke="currentColor"
              strokeWidth="1.2"
              className="animate-forensic-dash"
            />
            <circle cx="40" cy="120" r="2.5" fill="currentColor" />
            <circle cx="120" cy="64" r="3" fill="currentColor" className="animate-df-node" />
            <circle cx="210" cy="92" r="2.5" fill="currentColor" />
            <circle
              cx="295"
              cy="38"
              r="3"
              fill="currentColor"
              className="animate-df-node"
              style={{ animationDelay: "0.7s" }}
            />
            <circle cx="370" cy="72" r="2.5" fill="currentColor" />
          </svg>
          <div
            className={`animate-forensic-scan-y absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent ${
              dark
                ? "via-on-primary/[0.06] border-b border-on-primary/[0.15]"
                : "via-text-primary/[0.03] border-b border-text-primary/[0.08]"
            } to-transparent`}
          />
        </>
      )}
    </div>
  );
}
