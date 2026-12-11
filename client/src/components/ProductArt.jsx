const s = { strokeLinejoin: "round", strokeWidth: 2 };

export function artType(category = "", name = "") {
  const t = `${category} ${name}`.toLowerCase();
  if (/art|craft|colou?r|paint|crayon|brush|sketch|canvas|clay|drawing/.test(t)) return "art";
  if (/office|stapler|staple|file|folder|tape|glue|scissor|clip|calculator|desk|envelope|marker board/.test(t)) return "office";
  if (/pen|pencil|writing|highlighter|marker|refill|ink|eraser|sharpener|geometry/.test(t)) return "pen";
  return "notebook";
}

const drawings = {
  pen: <g transform="rotate(-45 40 40)"><rect x="6" y="33" width="8" height="14" fill="#E57373" stroke="#9A6B00" {...s}/><rect x="14" y="33" width="42" height="14" fill="#F2B01E" stroke="#9A6B00" {...s}/><path d="M56 33l15 7-15 7z" fill="#F3D9B1" stroke="#9A6B00" {...s}/><path d="M66.5 38l4.5 2-4.5 2z" fill="#333"/></g>,
  notebook: <><rect x="18" y="12" width="46" height="58" rx="4" fill="#3E7CB1" stroke="#1F4A73" {...s}/><path d="M18 22h-5M18 32h-5M18 42h-5M18 52h-5M18 62h-5" stroke="#1F4A73" strokeWidth="3" strokeLinecap="round"/><rect x="26" y="24" width="30" height="22" rx="2" fill="#FBF6EA"/><path d="M30 31h22M30 38h14" stroke="#9AA7B5" strokeWidth="2" strokeLinecap="round"/></>,
  art: <><path d="M40 10C22 10 10 24 12 40c2 15 14 26 27 26 7 0 7-6 4-9-3-4 0-9 6-9h8c7 0 12-5 12-12C69 21 56 10 40 10z" fill="#F4D7A8" stroke="#8A5A1F" {...s}/><circle cx="27" cy="29" r="5" fill="#D62B1F"/><circle cx="41" cy="22" r="5" fill="#2F7FBF"/><circle cx="55" cy="30" r="5" fill="#4E8A5B"/><circle cx="25" cy="45" r="5" fill="#F2B01E"/></>,
  office: <><path d="M12 24a4 4 0 0 1 4-4h16l6 6h26a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#C98A25" stroke="#7A4F10" {...s}/><path d="M12 36a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#F2B01E" stroke="#7A4F10" {...s}/><rect x="30" y="44" width="20" height="10" rx="3" fill="#FBF6EA"/></>
};

export default function ProductArt({ category, name, type }) {
  const t = type || artType(category, name);
  return <div className={`art art-${t}`} role="img" aria-label={name || category || "Stationery product"}>
    <svg viewBox="0 0 80 80" aria-hidden="true">{drawings[t]}</svg>
  </div>;
}
