export function ServiceIcon({
  icon,
  className = "w-6 h-6 text-text-primary",
}: {
  icon: string;
  className?: string;
}) {
  switch (icon) {
    // Questioned Document Examination: pen nib + self-drawing signature stroke
    case "draw":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Subtle document baseline */}
          <path d="M3 19.5h18" strokeOpacity={0.25} />
          {/* Animated signature stroke */}
          <path
            d="M4.5 16.5c1.5-2.5 3-2.5 4.2 0s2.5 2 3.8-.5 2.3-1.5 3.5.2"
            className="animate-qde-stroke"
          />
          {/* Gliding pen nib */}
          <g className="animate-qde-pen">
            <path d="M12.5 4.5l3 3L8 15H5v-3l7.5-7.5z" />
            <path d="M11 6l3 3" />
          </g>
        </svg>
      );

    // Fingerprint Analysis: concentric friction ridges + scanning beam
    case "fingerprint":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
          <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
          <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
          <path d="M2 12a10 10 0 0 1 18-6" />
          <path d="M2 16h.01" />
          <path d="M21.8 16c.2-2 .131-5.354 0-6" />
          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
          <path d="M8.65 22c.21-.66.45-1.32.57-2" />
          <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
          {/* Scanning verification beam */}
          <line
            x1="3"
            y1="12"
            x2="21"
            y2="12"
            strokeWidth={1.4}
            className="animate-fp-scan"
          />
        </svg>
      );

    // Digital Forensics: workstation + mobile device with pulsing forensic nodes
    case "devices":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Workstation screen */}
          <path d="M4 16V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2" />
          <path d="M2 18h10" />
          {/* Mobile endpoint */}
          <rect x="14" y="9" width="7" height="11" rx="1.5" />
          {/* Pulsing extraction / hash nodes */}
          <circle cx="8" cy="10" r="1" fill="currentColor" className="animate-df-node" />
          <circle
            cx="17.5"
            cy="14.5"
            r="1"
            fill="currentColor"
            className="animate-df-node"
            style={{ animationDelay: "0.6s" }}
          />
          <path
            d="M9.5 10h2.5l1.5 2.5"
            strokeOpacity={0.45}
            strokeDasharray="2 2"
          />
        </svg>
      );

    // Legal Consultation & Expert Witness: gavel tap animation
    case "gavel":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Sound block */}
          <path d="M3 20h9" />
          <path d="M4 17h7" strokeOpacity={0.5} />
          {/* Animated gavel */}
          <g className="animate-legal-gavel">
            <path d="M14 5l5 5" />
            <path d="M10.5 8.5l5 5" />
            <path d="M12.5 6.5l2-2 3 3-2 2" />
            <path d="M10.5 8.5l-2 2 3 3 2-2" />
            <path d="M14 12l6 6" />
          </g>
        </svg>
      );

    // Insurance Claim Evidence Collection: sealed evidence box + animated verification check
    case "inventory_2":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
          {/* Animated tamper-evident verification seal check */}
          <path d="M9.5 14l2 2 3.5-4" className="animate-ins-seal" />
        </svg>
      );

    // Default / Future forensic disciplines: minimal reticle + node pulse
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" strokeOpacity={0.35} />
          <circle cx="12" cy="12" r="3" className="animate-df-node" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      );
  }
}
