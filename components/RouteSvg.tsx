export default function RouteSvg() {
  return (
    <svg viewBox="0 0 358 150" className="w-full rounded-xl bg-ub-g100" role="img" aria-label="Route from Glen Ellyn to West Loop Garage by car, then Route Share to 125 S Clark">
      <path d="M24 118 C80 118 110 60 170 66 S 230 80 262 84" fill="none" stroke="#757575" strokeWidth="4" strokeLinecap="round" />
      <path d="M262 84 L322 40" fill="none" stroke="#276EF1" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 0" />
      <circle cx="24" cy="118" r="6" fill="#000" />
      <text x="24" y="140" fontSize="11" fontWeight="600" textAnchor="start">Glen Ellyn</text>
      <rect x="248" y="70" width="28" height="28" rx="6" fill="#000" />
      <text x="262" y="90" fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle">P</text>
      <text x="262" y="114" fontSize="11" fontWeight="600" textAnchor="middle">West Loop Garage</text>
      <path d="M322 40 m-7 -2 a7 7 0 1 1 14 0 c0 7 -7 14 -7 14 s-7 -7 -7 -14z" fill="#276EF1" transform="translate(0 -4)" />
      <circle cx="322" cy="34" r="2.5" fill="#fff" />
      <text x="322" y="62" fontSize="11" fontWeight="600" textAnchor="end">125 S Clark</text>
    </svg>
  );
}
