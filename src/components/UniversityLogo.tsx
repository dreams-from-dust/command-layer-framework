import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function UniversityLogo({ className = "w-11 h-11", showText = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Olive Branch/Wheat Stem (Green: #108A43) */}
        <g id="leaves">
          {/* Main stem curve */}
          <path
            d="M 90 220 Q 90 280 160 285"
            stroke="#108A43"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Stem bottom flourish */}
          <path
            d="M 160 285 Q 110 280 90 250"
            stroke="#F58E14"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Bottom long orange swoosh */}
          <path
            d="M 90 240 Q 110 330 250 330 Q 320 330 350 315"
            stroke="#F58E14"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Leaf pairs climbing up */}
          {/* Leaf 1 left */}
          <path d="M 91 210 Q 75 220 90 240 Q 105 220 91 210 Z" fill="#108A43" />
          {/* Leaf 1 right */}
          <path d="M 93 210 Q 110 220 95 240 Q 80 220 93 210 Z" fill="#108A43" />

          {/* Leaf 2 left */}
          <path d="M 97 180 Q 78 185 92 208 Q 112 195 97 180 Z" fill="#108A43" />
          {/* Leaf 2 right */}
          <path d="M 99 180 Q 118 185 104 208 Q 84 195 99 180 Z" fill="#108A43" />

          {/* Leaf 3 left */}
          <path d="M 108 148 Q 90 150 102 178 Q 122 165 108 148 Z" fill="#108A43" />
          {/* Leaf 3 right */}
          <path d="M 110 148 Q 128 150 116 178 Q 96 165 110 148 Z" fill="#108A43" />

          {/* Leaf 4 left */}
          <path d="M 125 118 Q 106 118 116 148 Q 138 135 125 118 Z" fill="#108A43" />
          {/* Leaf 4 right */}
          <path d="M 127 118 Q 146 118 132 148 Q 110 135 127 118 Z" fill="#108A43" />

          {/* Leaf 5 left (top single) */}
          <path d="M 148 85 Q 130 92 138 120 Q 158 108 148 85 Z" fill="#108A43" />
          {/* Leaf 5 right */}
          <path d="M 152 85 Q 170 92 158 120 Q 138 108 152 85 Z" fill="#108A43" />
        </g>

        {/* Center "U" (Orange: #F58E14) */}
        <g id="letter-u">
          {/* Elegant curved heavy U */}
          <path
            d="M 175 110 L 175 220 A 45 45 0 0 0 265 220 L 265 110 L 232 110 L 232 220 A 12 12 0 0 1 208 220 L 208 110 Z"
            fill="#F58E14"
          />
          {/* Left swoop on U */}
          <path
            d="M 175 220 Q 175 285 240 285 Q 305 285 305 220 L 305 230 A 65 65 0 0 1 175 230 Z"
            fill="#F58E14"
          />
        </g>

        {/* Right "L" and Base (Orange: #F58E14) */}
        <g id="letter-l">
          <path
            d="M 275 110 L 315 110 L 315 285 L 435 285 L 435 315 L 275 315 Z"
            fill="#F58E14"
          />
        </g>

        {/* Right side Molecular / AI Network (Black: #231F20, Orange Node: #F58E14) */}
        <g id="molecular-network">
          {/* Central node */}
          <circle cx="360" cy="190" r="14" fill="#231F20" />

          {/* Connectors with lines */}
          <line x1="360" y1="190" x2="330" y2="135" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="385" y2="125" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="425" y2="150" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="435" y2="210" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="395" y2="240" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="325" y2="215" stroke="#231F20" strokeWidth="4.5" />
          <line x1="360" y1="190" x2="315" y2="162" stroke="#231F20" strokeWidth="4.5" />

          {/* Outer circle nodes */}
          <circle cx="330" cy="135" r="15" fill="#231F20" />
          <circle cx="385" cy="125" r="11" fill="#231F20" />
          <circle cx="425" cy="150" r="14" fill="#231F20" />
          <circle cx="435" cy="210" r="15" fill="#231F20" />
          <circle cx="395" cy="240" r="13" fill="#231F20" />
          <circle cx="325" cy="215" r="15" fill="#231F20" />
          <circle cx="315" cy="162" r="13" fill="#231F20" />

          {/* Free-floating Orange Atoms/Nodes typical in UL logo */}
          <circle cx="355" cy="115" r="15" fill="#F58E14" />
          <circle cx="378" cy="155" r="11" fill="#F58E14" />
          <circle cx="355" cy="232" r="9" fill="#F58E14" />
        </g>

        {/* Text bottom: UNIVERSITY OF LAYYAH 2022 */}
        {showText && (
          <g id="logo-text">
            <text
              x="260"
              y="355"
              fill="#231F20"
              fontSize="31"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
              textAnchor="middle"
              letterSpacing="1"
            >
              UNIVERSITY OF
            </text>
            <text
              x="260"
              y="390"
              fill="#231F20"
              fontSize="36"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
              textAnchor="middle"
              letterSpacing="1.5"
            >
              LAYYAH
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
