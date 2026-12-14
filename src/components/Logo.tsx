/**
 * Print logo mark.
 * A sheet of printer paper with a folded corner, and the letter P
 * drawn inside it in deep green. Charcoal outline, white paper.
 * Reads clearly down to favicon size.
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
      {/* the P */}
      <path
        d="M27 47 V20 H36.5 a7.5 7.5 0 0 1 0 15 H27"
        fill="none"
        stroke="#1E5B3F"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
