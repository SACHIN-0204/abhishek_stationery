const tones = {
  color: { a: "#D62B1F", leaf: "#F2A01B", leaf2: "#7A1F10" },
  light: { a: "#FFFEFA", leaf: "#F2A01B", leaf2: "#F4A58F" },
  dark: { a: "#A81E15", leaf: "#F2A01B", leaf2: "#7A1F10" }
};

/* Abhishek Stationery Store mark: a notebook with a pencil, drawn as vector so its colours can change per screen.
   tone: "color" (brand red + orange), "light" (for dark backgrounds), "dark" (deep red) */
export default function Logo({ tone = "color", size = 44, title = "Abhishek Stationery Store" }) {
  const c = tones[tone] || tones.color;
  return <svg className="logo-mark" viewBox="0 0 100 80" height={size} width={size * 1.25} role="img" aria-label={title}>
    <rect x="10" y="8" width="48" height="64" rx="6" fill={c.a}/>
    <path d="M10 22h-4M10 36h-4M10 50h-4M10 64h-4" stroke={c.a} strokeWidth="4" strokeLinecap="round"/>
    <path d="M24 26h24M24 38h24M24 50h14" stroke={c.leaf2} strokeWidth="3.5" strokeLinecap="round" opacity=".55"/>
    <path d="M69.4 63.2 94.4 16.4 85.6 11.7 60.6 58.5Z" fill={c.leaf}/>
    <path d="M90.6 23.5 94.4 16.4 85.6 11.7 81.8 18.8Z" fill={c.leaf2}/>
    <path d="M58 74 69.4 63.2 60.6 58.5Z" fill={c.leaf2}/>
  </svg>;
}
