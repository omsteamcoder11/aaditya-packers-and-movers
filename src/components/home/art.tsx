import type { ReactNode } from 'react'

/* Shared illustration parts. Every household item stands on (0,0): x grows right, y is negative upwards. */

export function Sofa() {
  return (
    <g>
      <rect x="4" y="-62" width="132" height="44" rx="12" fill="#f2b632" />
      <rect x="22" y="-38" width="48" height="22" rx="5" fill="#ffd061" />
      <rect x="71" y="-38" width="48" height="22" rx="5" fill="#ffd061" />
      <rect x="0" y="-46" width="24" height="40" rx="10" fill="#e0a01f" />
      <rect x="116" y="-46" width="24" height="40" rx="10" fill="#c98a12" />
      <rect x="20" y="-18" width="100" height="12" fill="#c98a12" />
      <path d="M12-6h8v6h-6zM120-6h8l-2 6h-6z" fill="#5b3a1a" />
    </g>
  )
}

export function Fridge() {
  return (
    <g>
      <rect x="0" y="-124" width="60" height="120" rx="7" fill="#f4f7fb" />
      <path d="M46-124h7a7 7 0 0 1 7 7v106a7 7 0 0 1-7 7h-7z" fill="#d3dcea" />
      <path d="M0-82h60" stroke="#a9b6cc" strokeWidth="2.5" />
      <path d="M9-112v18M9-72v28" stroke="#7a88a5" strokeWidth="4" strokeLinecap="round" />
      <path d="M8-4h8v4H8zM44-4h8v4h-8z" fill="#2b2f55" />
    </g>
  )
}

export function Television() {
  return (
    <g>
      <rect x="0" y="-26" width="104" height="22" rx="3" fill="#9a5f2c" />
      <path d="M52-26h52v19a3 3 0 0 1-3 3H52z" fill="#7f4c20" />
      <path d="M10-4h7v4h-7zM87-4h7v4h-7z" fill="#5b3a1a" />
      <path d="M40-34h24v8H40z" fill="#1b1d3e" />
      <rect x="6" y="-92" width="92" height="59" rx="4" fill="#1b1d3e" />
      <rect x="11" y="-87" width="82" height="49" rx="2" fill="#3f6fd1" />
      <path d="M11-87h46L25-38H11z" fill="#6d97ea" />
    </g>
  )
}

export function Plant() {
  return (
    <g>
      <path d="M21-24C20-52 4-60-6-58c2 18 12 30 27 34z" fill="#2f8f4e" />
      <path d="M22-24c-2-34 10-50 26-52 2 24-8 44-26 52z" fill="#247a41" />
      <path d="M21-24C12-54 14-74 22-88c10 16 10 40-1 64z" fill="#43ab62" />
      <path d="M4-28h34l-5 28H9z" fill="#e9edf5" />
      <path d="M26-28h12l-5 28h-9z" fill="#c4cde0" />
    </g>
  )
}

export function Box({ s = 1 }: { s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <rect x="0" y="-50" width="62" height="50" rx="2" fill="#d9a066" />
      <path d="M44-50h16a2 2 0 0 1 2 2v46a2 2 0 0 1-2 2H44z" fill="#bd8145" />
      <path d="M24-50h13v17l-6.5-4-6.5 4z" fill="#f1cf9d" />
      <path d="M8-9h14M8-15h9" stroke="#8a5727" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

export function Palm({ fill = '#247a41', trunk = '#7f4c20' }: { fill?: string; trunk?: string }) {
  return (
    <g>
      <path d="M-5 0C-2-50-6-90 4-134l7 1C4-90 8-48 6 0z" fill={trunk} />
      <path
        d="M8-132c-22-24-48-20-60 2 20-8 38-8 60-2zM8-132c22-26 50-22 62 2-22-10-40-8-62-2zM8-132c-30-8-50 12-50 38 14-20 28-32 50-38zM8-132c30-8 50 14 48 38-12-20-26-32-48-38zM8-132c-6-24-2-42 14-50 6 20 0 38-14 50z"
        fill={fill}
      />
    </g>
  )
}

type Spin = (hub: ReactNode) => ReactNode

function Wheel({ x, spin }: { x: number; spin: Spin }) {
  return (
    <g transform={`translate(${x} 190)`}>
      <circle r="25" fill="#15162f" />
      {spin(
        <g>
          <circle r="14" fill="#dfe5ef" />
          <path d="M0-13V13M-13 0H13M-9-9 9 9M9-9-9 9" stroke="#8793ad" strokeWidth="3" />
          <circle r="4.5" fill="#cc0000" />
        </g>
      )}
    </g>
  )
}

/** Side view lorry facing right, 512 x 215. `open` swaps the container for a flat bed that carries `children`. */
export function Truck({ open = false, spin, children }: { open?: boolean; spin: Spin; children?: ReactNode }) {
  return (
    <g>
      {open && children}
      <rect x="14" y="166" width="470" height="14" fill="#15162f" />
      {open ? (
        <g>
          <rect x="8" y="112" width="342" height="58" rx="3" fill="#fff" />
          <path d="M8 154h342v13a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#d5dcea" />
          <path d="M8 119h342" stroke="#1a1a6e" strokeWidth="6" />
          <text x="179" y="146" textAnchor="middle" fontSize="20" fontWeight="800" fill="#cc0000" textLength="300" lengthAdjust="spacingAndGlyphs">
            AADITYA PACKERS &amp; MOVERS
          </text>
        </g>
      ) : (
        <g>
          <rect x="8" y="14" width="342" height="156" rx="5" fill="#fff" />
          <path d="M8 170v-34C110 154 230 116 350 50v115a5 5 0 0 1-5 5z" fill="#1a1a6e" />
          <path d="M8 124C110 144 230 102 350 34v16C230 116 110 154 8 136z" fill="#cc0000" />
          <text x="26" y="58" fontSize="34" fontWeight="800" fill="#cc0000" textLength="188" lengthAdjust="spacingAndGlyphs">
            AADITYA
          </text>
          <text x="26" y="84" fontSize="17" fontWeight="700" fill="#1a1a6e" textLength="188" lengthAdjust="spacingAndGlyphs">
            PACKERS &amp; MOVERS
          </text>
        </g>
      )}
      <path d="M358 52h72q18 0 26 17l22 50q24 4 26 22v29q0 4-4 4H358z" fill="#26309a" />
      <path d="M358 138h146v32q0 4-4 4H358z" fill="#1a1a6e" />
      <path d="M386 68h40q9 0 13 9l18 40h-71z" fill="#cdeafd" />
      <path d="M386 68h22l-22 40z" fill="#fff" opacity=".7" />
      <path d="M380 60v110" stroke="#1a1a6e" strokeWidth="2.5" />
      <path d="M390 130h16" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M492 138h12v14h-12q-4-7 0-14z" fill="#ffe08a" />
      <rect x="484" y="162" width="28" height="12" rx="4" fill="#dfe5ef" />
      <Wheel x={78} spin={spin} />
      <Wheel x={134} spin={spin} />
      <Wheel x={432} spin={spin} />
    </g>
  )
}
