/**
 * Easy Store logo mark.
 * A sheet of printer paper with a folded corner, and the letter E
 * formed by three stacked green bars inside it. Charcoal outline,
 * deep green accent, white paper. Reads clearly down to favicon size.
 */
export default function LogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} shrink-0`} aria-hidden="true" role="img">
      {/* back sheet, slightly offset, like a stack of paper */}
      <path
        d="M9 13 H33 L43 23 V61 H9 Z"
        fill="#F3EFE7"
        stroke="#26221D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* front sheet */}
      <path
        d="M16 5 H40 L52 17 V57 H16 Z"
        fill="#FFFFFF"
        stroke="#26221D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* folded corner */}
      <path
        d="M40 5 V17 H52 Z"
        fill="#E9F0EB"
        stroke="#26221D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* the E, three stacked bars */}
      <g fill="#1E5B3F">
        <rect x="23" y="20" width="5.5" height="26" />
        <rect x="23" y="20" width="19" height="5.5" />
        <rect x="23" y="30.25" width="14.5" height="5.5" />
        <rect x="23" y="40.5" width="19" height="5.5" />
      </g>
    </svg>
  );
}
