export function SwiggyMessLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#FC8019" />
      <path
        d="M20 7.5C13.9249 7.5 9 12.4249 9 18.5C9 24.1 13.7 28.9 18.45 32.15C19.38 32.78 20.62 32.78 21.55 32.15C26.3 28.9 31 24.1 31 18.5C31 12.4249 26.0751 7.5 20 7.5Z"
        fill="white"
      />
      <path
        d="M14.2 18.5H25.8C25.8 21.7033 23.2033 24.3 20 24.3C16.7967 24.3 14.2 21.7033 14.2 18.5Z"
        fill="#FC8019"
      />
      <path
        d="M16.5 14.8C16.5 14.1 17.1 13.6 17.7 13.9M20 13.9C20 13.1 20.6 12.6 21.2 13M23.5 14.8C23.5 14.1 22.9 13.6 22.3 13.9"
        stroke="#FC8019"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function RajmaBowlArt({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <rect width="80" height="80" rx="16" fill="#FFF1E4" />
      <ellipse cx="40" cy="46" rx="26" ry="18" fill="#FFFFFF" stroke="#E8D8CA" strokeWidth="2" />
      <ellipse cx="40" cy="44" rx="22" ry="14" fill="#FBF7F2" />
      {/* Rice half */}
      <path d="M18 44C18 36.268 27.85 30 40 30V58C27.85 58 18 51.732 18 44Z" fill="#FFFDF9" />
      <circle cx="29" cy="41" r="1.4" fill="#E6DDD3" />
      <circle cx="33" cy="48" r="1.4" fill="#E6DDD3" />
      <circle cx="26" cy="47" r="1.2" fill="#E6DDD3" />
      <circle cx="35" cy="37" r="1.3" fill="#E6DDD3" />
      {/* Rajma curry half */}
      <path d="M40 30C52.15 30 62 36.268 62 44C62 51.732 52.15 58 40 58V30Z" fill="#B6421F" />
      <ellipse cx="48" cy="40" rx="3.4" ry="2.2" transform="rotate(-18 48 40)" fill="#7A2410" />
      <ellipse cx="53" cy="47" rx="3.2" ry="2.1" transform="rotate(14 53 47)" fill="#7A2410" />
      <ellipse cx="45" cy="50" rx="3" ry="2" transform="rotate(-8 45 50)" fill="#7A2410" />
      <ellipse cx="54" cy="39" rx="2.4" ry="1.6" fill="#D45B2A" />
      {/* Mint garnish */}
      <path d="M39 39C42 36 45 37 45 39C43 41 40 41 39 39Z" fill="#2E9D5B" />
      <path d="M38 41C35 39 33 41 34 43C36 44 38 43 38 41Z" fill="#3AB56B" />
      {/* Bowl rim highlight */}
      <ellipse cx="40" cy="44" rx="22" ry="14" stroke="#FC8019" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  )
}

export function KathiRollArt({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <rect width="80" height="80" rx="16" fill="#FFF3E0" />
      {/* Drink cup */}
      <rect x="48" y="24" width="16" height="28" rx="4" fill="#FFFFFF" stroke="#E2D3C5" strokeWidth="1.8" />
      <rect x="50" y="32" width="12" height="17" rx="2" fill="#D9F5E3" />
      <path d="M56 24L61 13" stroke="#FC8019" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="54" cy="39" r="1.5" fill="#71C78F" />
      <circle cx="59" cy="44" r="1.3" fill="#71C78F" />
      {/* Kathi roll */}
      <g transform="rotate(-24 31 44)">
        <rect x="13" y="34" width="38" height="21" rx="9" fill="#F2C894" stroke="#D9A05B" strokeWidth="1.6" />
        <rect x="13" y="34" width="17" height="21" rx="6" fill="#FFFFFF" stroke="#E5D6C9" strokeWidth="1.4" />
        <line x1="21" y1="35" x2="21" y2="54" stroke="#FC8019" strokeWidth="1.6" strokeDasharray="2 2" />
        {/* Filling peeking out */}
        <circle cx="48" cy="41" r="4" fill="#FC8019" />
        <circle cx="49" cy="48" r="3.4" fill="#2E9D5B" />
        <circle cx="44" cy="44" r="3" fill="#F59E0B" />
      </g>
    </svg>
  )
}

export function ThaliArt({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#F4EFEA" stroke="#DFD3C8" strokeWidth="2" />
      <circle cx="32" cy="32" r="23" fill="#FFFFFF" />
      {/* Dal bowl */}
      <circle cx="23" cy="23" r="8" fill="#F5B82E" stroke="#E2D3C5" strokeWidth="1.5" />
      <circle cx="21" cy="21" r="2" fill="#D97706" fillOpacity="0.6" />
      {/* Paneer bowl */}
      <circle cx="41" cy="23" r="8" fill="#E4572E" stroke="#E2D3C5" strokeWidth="1.5" />
      <rect x="38" y="20" width="4" height="4" rx="1" fill="#FFF3E0" />
      <rect x="42" y="24" width="3.5" height="3.5" rx="0.8" fill="#FFF3E0" />
      {/* Rice */}
      <ellipse cx="24" cy="42" rx="9" ry="7" fill="#FFFDF7" stroke="#E8DFD5" strokeWidth="1.5" />
      {/* Rotis */}
      <circle cx="41" cy="42" r="8.5" fill="#E9C28D" stroke="#D1A166" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="1.2" fill="#B57E43" />
      <circle cx="43" cy="44" r="1.4" fill="#B57E43" />
      <circle cx="39" cy="45" r="1" fill="#B57E43" />
    </svg>
  )
}
