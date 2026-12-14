import { useId } from 'react';

// Escultura orbital de fita — geometria proprietária da marca.
// Duas fitas complementares em perspectiva, com extrusão, luz de borda,
// reflexo especular e sombra de contato. SVG inline para permitir
// animações de entrada e parallax por camadas.
export const PATH_TOP =
  'M19 96 C-1 69 13 40 35 20 C45 10 59 7 77 7 H130 C163 7 182 29 181 55 C173 42 160 37 141 37 H109 C87 37 75 47 63 63 L36 96 Z';
export const PATH_BOTTOM =
  'M36 96 H76 C98 96 112 86 126 68 L151 37 C171 37 184 46 183 62 C180 84 160 110 139 123 C131 128 120 130 105 130 H58 C35 130 19 117 19 96 Z';

export default function RibbonSculpture({ className = '' }) {
  const uid = useId().replace(/:/g, 'r');
  const g = n => `url(#${uid}-${n})`;
  return (
    <svg
      className={className}
      viewBox="0 0 720 650"
      role="img"
      aria-label="Escultura de fita entrelaçada da Orion Code"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${uid}-top`} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#C9BBFF" />
          <stop offset=".4" stopColor="#7A6BFF" />
          <stop offset=".72" stopColor="#3D46F2" />
          <stop offset="1" stopColor="#5B7DFF" />
        </linearGradient>
        <linearGradient id={`${uid}-bottom`} x1="1" y1="0" x2="0" y2="1">
          <stop stopColor="#151746" />
          <stop offset=".38" stopColor="#3235BD" />
          <stop offset=".72" stopColor="#4F5BFF" />
          <stop offset="1" stopColor="#2723C4" />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#EFE9FF" stopOpacity=".85" />
          <stop offset=".5" stopColor="#BFB4FF" stopOpacity=".35" />
          <stop offset="1" stopColor="#4F5BFF" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id={`${uid}-spec`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFF" stopOpacity="0" />
          <stop offset=".45" stopColor="#FFF" stopOpacity=".5" />
          <stop offset=".62" stopColor="#FFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#181C50" />
          <stop offset="1" stopColor="#070818" />
        </linearGradient>
        <radialGradient id={`${uid}-aura`}>
          <stop stopColor="#514BFF" stopOpacity=".34" />
          <stop offset=".6" stopColor="#3A3BD8" stopOpacity=".12" />
          <stop offset="1" stopColor="#514BFF" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-blurS`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${uid}-blurL`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <clipPath id={`${uid}-clipTop`}>
          <path d={PATH_TOP} />
        </clipPath>
        <clipPath id={`${uid}-clipBottom`}>
          <path d={PATH_BOTTOM} />
        </clipPath>
      </defs>

      {/* luz ambiente e sombra de chão */}
      <ellipse cx="365" cy="325" rx="305" ry="272" fill={g('aura')} />
      <ellipse cx="352" cy="545" rx="218" ry="27" fill="#000" opacity=".7" filter={g('blurL')} />
      <ellipse cx="352" cy="540" rx="150" ry="16" fill="#1A1D5C" opacity=".5" filter={g('blurL')} />

      <g transform="translate(42 78) rotate(-12 320 250) scale(3.35)">
        {/* extrusão profunda — paredes laterais da fita */}
        <g transform="translate(3.4 9)" opacity=".95">
          <path d={PATH_TOP} fill="#0B0E2E" />
          <path d={PATH_BOTTOM} fill="#0B0E2E" />
        </g>
        <g transform="translate(1.7 4.5)">
          <path d={PATH_TOP} fill={g('wall')} />
          <path d={PATH_BOTTOM} fill={g('wall')} />
        </g>

        {/* faces principais */}
        <path d={PATH_TOP} fill={g('top')} />
        <path d={PATH_BOTTOM} fill={g('bottom')} />

        {/* oclusão onde a fita superior passa por cima da inferior */}
        <g clipPath={g('clipBottom')}>
          <ellipse cx="163" cy="45" rx="26" ry="12" fill="#05060F" opacity=".5" filter={g('blurS')} />
        </g>

        {/* reflexo especular suave */}
        <g clipPath={g('clipTop')}>
          <rect x="40" y="-30" width="60" height="140" fill={g('spec')} opacity=".65" transform="rotate(-24 70 40)" />
          <ellipse cx="60" cy="14" rx="34" ry="10" fill="#F3EDFF" opacity=".4" filter={g('blurS')} />
        </g>
        <g clipPath={g('clipBottom')}>
          <rect x="66" y="88" width="46" height="80" fill={g('spec')} opacity=".3" transform="rotate(-24 89 120)" />
        </g>

        {/* luz de borda */}
        <path d={PATH_TOP} fill="none" stroke={g('edge')} strokeWidth=".7" />
        <path d={PATH_BOTTOM} fill="none" stroke={g('edge')} strokeWidth=".55" />
      </g>
    </svg>
  );
}
