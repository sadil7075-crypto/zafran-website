function Crocus({ x, y, size, lean, front, back }: { x: number; y: number; size: number; lean: number; front: string; back: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${size})`} strokeLinejoin="round" strokeWidth="14">
      <path d="M-6 150L-22 420L18 424L10 150Z" fill="#e9c9a0" stroke="#e9c9a0" />
      <path d="M-20 420C-70 330-92 240-96 170" fill="none" stroke="#2f6a45" strokeWidth="16" strokeLinecap="round" />
      <path d="M20 420C60 340 84 280 104 226" fill="none" stroke="#2f6a45" strokeWidth="16" strokeLinecap="round" />
      <path d="M-20 150L-128 40L-150-70L-104-150L-40-96L-6 40Z" fill={back} stroke={back} />
      <path d="M20 150L126 44L152-60L112-150L44-100L6 40Z" fill={back} stroke={back} />
      <path d="M-10 60C-40-40-52-120-70-196M0 60C0-50 4-130 2-214M10 60C40-40 56-110 78-186" fill="none" stroke="#e94e1b" strokeWidth="20" strokeLinecap="round" />
      <path d="M0 170L-70 110L-88 0L-46-92L0-128L48-90L86 4L68 112Z" fill={front} stroke={front} />
    </g>
  );
}

/** The paper crocuses beside the contact form. */
export const Garden = ({ label }: { label: string }) => (
  <svg className="garden" viewBox="0 0 640 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
    <Crocus x={470} y={300} size={1.05} lean={9} front="#a98ad0" back="#8a68b8" />
    <Crocus x={180} y={380} size={1.35} lean={-8} front="#5b2a6e" back="#7a4794" />
    <Crocus x={420} y={660} size={1.15} lean={5} front="#762530" back="#99303f" />
  </svg>
);
