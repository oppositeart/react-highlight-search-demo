type CardHeaderType = {
  y: number;
  titleWidth: number;
  isOpen?: boolean;
};

/** Accordion header: checkbox, title and arrow */
const CardHeader = ({ y, titleWidth, isOpen = false }: CardHeaderType) => (
  <g transform={`translate(90 ${y})`}>
    <rect x="22" y="18" width="16" height="16" rx="4" fill="#4f46e5" />
    <path d="M26.5 26h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <rect x="52" y="21" width={titleWidth} height="10" rx="5" fill="#c8c6e0" />
    <path
      d={isOpen ? "m344 29 6-6 6 6" : "m344 23 6 6 6-6"}
      fill="none"
      stroke="#7c75ff"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

/**
 * A lost page hides behind an accordion section and ducks when the magnifier gets close.
 * Decorative only, the animation lives in notFoundPage.css.
 */
const NotFoundIllustration = () => (
  <svg
    className="not-found-illustration"
    viewBox="70 0 420 340"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="not-found-card" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#1b1a22" />
        <stop offset="1" stopColor="#2c2b38" />
      </linearGradient>
      <linearGradient id="not-found-border">
        <stop stopColor="#4f46e5" />
        <stop offset="1" stopColor="#4c47a2" />
      </linearGradient>
      <linearGradient id="not-found-handle" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#7c75ff" />
        <stop offset="1" stopColor="#4f46e5" />
      </linearGradient>
      {/* Everything below the top edge of the first section is hidden behind it */}
      <clipPath id="not-found-hideout">
        <rect x="70" y="0" width="420" height="104" />
      </clipPath>
    </defs>

    {/* The lost page */}
    <g clipPath="url(#not-found-hideout)">
      <g className="not-found-lost-page">
        <path
          d="M316 18h56l24 24v90h-80a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z"
          fill="#fafafa"
        />
        <path d="M372 18v16a8 8 0 0 0 8 8h16Z" fill="#c8c6e0" />
        <rect x="320" y="30" width="34" height="5" rx="2.5" fill="#d9d7ea" />
        <circle cx="338" cy="58" r="9" fill="#1a1923" />
        <circle cx="366" cy="58" r="9" fill="#1a1923" />
        <g className="not-found-gaze" fill="#fff">
          <circle cx="336" cy="60" r="3.5" />
          <circle cx="364" cy="60" r="3.5" />
        </g>
        <path
          d="M347 74q5 5 10 0"
          fill="none"
          stroke="#1a1923"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="325" cy="72" r="5" fill="#ffb3c7" />
        <circle cx="379" cy="72" r="5" fill="#ffb3c7" />
      </g>
    </g>

    {/* Accordion sections */}
    <g fill="url(#not-found-card)" stroke="url(#not-found-border)" strokeWidth="2">
      <rect x="90" y="92" width="380" height="52" rx="24" />
      <rect x="90" y="158" width="380" height="104" rx="24" />
      <rect x="90" y="276" width="380" height="52" rx="24" />
    </g>
    <CardHeader y={92} titleWidth={78} />
    <CardHeader y={158} titleWidth={104} isOpen />
    <CardHeader y={276} titleWidth={64} />

    {/* Content of the expanded section */}
    <path d="M91 208h378" stroke="#4c47a2" />
    <rect x="112" y="219" width="13" height="13" rx="3" fill="#00e883" />
    <rect x="134" y="222" width="120" height="7" rx="3.5" fill="#6d6b85" />
    <rect x="112" y="239" width="13" height="13" rx="3" fill="#00e883" />
    <rect x="134" y="242" width="86" height="7" rx="3.5" fill="#6d6b85" />
    <path
      d="m115 225.5 2.5 2.5 4.5-5M115 245.5l2.5 2.5 4.5-5"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Fingers of the page on the edge of the section */}
    <g className="not-found-fingers" fill="#fafafa">
      <rect x="312" y="86" width="8" height="15" rx="4" />
      <rect x="322" y="86" width="8" height="15" rx="4" />
      <rect x="374" y="86" width="8" height="15" rx="4" />
      <rect x="384" y="86" width="8" height="15" rx="4" />
    </g>

    {/* Magnifier: finds the only match on this page */}
    <g className="not-found-magnifier">
      <path
        d="m310 246 44 44"
        stroke="url(#not-found-handle)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="272" cy="208" r="50" fill="#1a1923" />
      <rect x="235" y="190" width="74" height="36" rx="4" fill="#ffd54a" />
      <text
        x="272"
        y="218"
        textAnchor="middle"
        fontSize="29"
        fontWeight="700"
        fill="#1a1923"
      >
        404
      </text>
      <circle
        cx="272"
        cy="208"
        r="50"
        fill="none"
        stroke="#fafafa"
        strokeWidth="7"
      />
      <path
        d="M241 192a35 35 0 0 1 17-15"
        fill="none"
        stroke="#ffffff80"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export { NotFoundIllustration };
