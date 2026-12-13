export default function Guitar() {
  return (
    <svg className="mateo-art" viewBox="0 0 520 230" aria-hidden="true" fill="none" stroke="#0b0d0e" strokeWidth="2">
    <g className="mateo-score" stroke="var(--pen-blue)" strokeWidth="1.3">
      {[0, 1, 2, 3, 4].map(i => (
        <path key={i} d={`M2 ${118+i*8} C110 ${10+i*9} 302 ${250+i*8} 518 ${116+i*9}`} />
      ))}
    </g>
    <g className="mateo-instrument" transform="rotate(-24 232 133)">
    <path fill="#fff" strokeWidth="2.8" d="M209 68 C179 66 181 87 146 65 C95 33 54 67 54 120 C54 182 98 211 148 181 C177 163 187 184 214 179 C246 174 249 148 246 121 C244 91 239 70 209 68Z"/>
    <path d="M65 95 Q83 54 124 66 M68 158 Q81 189 111 185 M222 79 Q237 86 236 103" strokeWidth="1.3"/>
    <circle cx="177" cy="123" r="29"/><circle cx="177" cy="123" r="24" fill="#0b0d0e"/>
    <path d="M105 98 L115 99 L115 149 L105 150 Z" fill="#0b0d0e"/>
    <path d="M208 109 L397 112 L397 134 L208 137 Z" fill="white"/>
    <path d="M397 112 Q404 106 414 107 L464 110 L463 136 L417 139 Q402 139 397 134Z" fill="white"/>
    <g strokeWidth="1.25">
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${222+i*14} 112v22`} />)}
      {[416, 434, 452].map(x => (
        <g key={x} fill="white">
          <circle cx={x} cy="102" r="3" />
          <circle cx={x} cy="144" r="3" />
        </g>
      ))}
    </g>
    <g strokeWidth=".85" stroke="#444">
      {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M111 ${114+i*3.6} L450 ${116+i*2.8}`} />)}
    </g>
    <path d="M152 155 Q163 163 186 158 Q177 175 156 165Z" fill="var(--pen-blue)" stroke="none"/>
    </g>
    <g stroke="var(--pen-blue)" strokeWidth="2.3"><path d="M51 69l-16 -6 M66 52l-8 -16 M87 46l1 -14"/><g transform="translate(70,28)"><path d="M337 76l0 -29 24 -7v30"/><ellipse cx="330" cy="77" rx="7" ry="4" transform="rotate(-25 330 77)" fill="var(--pen-blue)"/><ellipse cx="354" cy="71" rx="7" ry="4" fill="var(--pen-blue)"/></g></g>
    </svg>
  );
}
