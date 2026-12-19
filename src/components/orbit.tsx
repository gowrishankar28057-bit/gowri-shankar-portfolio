/** The far half of the disk passes behind the core. The near half crosses its lower edge. */
export function Orbit() {
  const near = "M40 162 C40 248 560 248 560 162";
  const far = "M40 162 C40 76 560 76 560 162";
  return (
    <svg className="orbit-art" viewBox="0 0 600 324" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="disk-light" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#15bcb9" />
          <stop offset=".18" stopColor="#64fcf4" />
          <stop offset=".4" stopColor="#c2fff2" />
          <stop offset=".57" stopColor="#fff0d2" />
          <stop offset=".77" stopColor="#ffba60" />
          <stop offset="1" stopColor="#a85e2d" />
        </linearGradient>
        <linearGradient id="horizon-light" x1="0" y1=".5" x2="1" y2=".35">
          <stop stopColor="#49fffc" />
          <stop offset=".27" stopColor="#159090" />
          <stop offset=".55" stopColor="#112027" />
          <stop offset=".85" stopColor="#bd6937" />
          <stop offset="1" stopColor="#ffe9af" />
        </linearGradient>
        <radialGradient id="horizon-core">
          <stop offset=".64" stopColor="#010304" />
          <stop offset=".91" stopColor="#040d0d" />
          <stop offset="1" stopColor="#142125" />
        </radialGradient>
        <filter id="orbit-bloom" x="-30%" y="-80%" width="160%" height="260%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g transform="rotate(-15 300 162)" strokeLinecap="round">
        <g stroke="url(#disk-light)">
          <ellipse cx="300" cy="162" rx="260" ry="64" strokeWidth="15" opacity=".6" filter="url(#orbit-bloom)" />
          <ellipse cx="300" cy="162" rx="281" ry="74" opacity=".33" />
          <ellipse cx="300" cy="162" rx="273" ry="70" strokeWidth="2" opacity=".5" />
          <ellipse cx="300" cy="162" rx="246" ry="60" strokeWidth="3" opacity=".65" />
          <ellipse cx="300" cy="162" rx="220" ry="53" opacity=".6" />
          <path d={far} strokeWidth="5" />
          <path d={far} pathLength="100" stroke="white" strokeWidth="3" className="orbit-stream orbit-stream-far" />
        </g>
        <g stroke="url(#horizon-light)">
          <circle cx="300" cy="162" r="115" filter="url(#orbit-bloom)" strokeWidth="10" opacity=".58" />
          <circle cx="300" cy="162" r="111" strokeWidth="2" fill="url(#horizon-core)" />
          <path d="M178 161 C181 29 365 -6 419 129" opacity=".42" strokeWidth="1.4" />
          <path d="M172 155 C187 13 366 -2 422 119" opacity=".25" />
          <path d="M184 166 A116 116 0 0 1 405 111" strokeWidth="3" opacity=".78" />
        </g>
        <g stroke="url(#disk-light)">
          <path d={near} strokeWidth="16" filter="url(#orbit-bloom)" opacity=".75" />
          <path d="M67 162 C67 230 533 230 533 162" strokeWidth="2" opacity=".64" />
          <path d="M54 162 C54 241 546 241 546 162" strokeWidth="2.5" />
          <path d={near} strokeWidth="6" />
          <path d="M27 162 C27 253 573 253 573 162" strokeWidth="1.4" opacity=".85" />
          <path d="M23 162 C23 266 577 266 577 162" strokeWidth="1" opacity=".43" />
          <path d={near} pathLength="100" stroke="#fffdef" strokeWidth="3.5" className="orbit-stream" />
        </g>
      </g>
    </svg>
  );
}
