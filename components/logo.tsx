export default function Logo() {
  const logoColor = '#009688';
  const starColor = '#C5A059';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-8 -8 422 496"
      width="100px"
      height="100px"
      role="img"
      aria-label="OM Monogram"
    >
      <defs>
        {/* Animated mask for drawing O */}
        <mask
          id="om-ring-mask"
          maskUnits="userSpaceOnUse"
          x="-8"
          y="-8"
          width="422"
          height="496"
        >
          <path
            className="om-ring-draw"
            d="
              M202 128
              C111 128 33 198 33 287
              C33 377 111 447 202 447
              C293 447 371 377 371 287
              C371 198 293 128 202 128
              Z
            "
            fill="none"
            stroke="white"
            strokeWidth="58"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={0}
          />
        </mask>

        {/* Animated reveal for M */}
        <clipPath id="om-letter-mask">
          <rect
            className="om-letter-reveal"
            x="0"
            y="0"
            width="405"
            height="480"
          />
        </clipPath>
      </defs>

      {/* Letter O */}
      <path
        d="
          M202 120
          C95 120 9 195 9 287
          C9 380 95 456 202 456
          C309 456 395 380 395 287
          C395 195 309 120 202 120 Z

          M202 137
          C284 137 348 205 348 287
          C348 371 284 438 202 438
          C120 438 56 371 56 287
          C56 205 120 137 202 137 Z
        "
        fill={logoColor}
        fillRule="evenodd"
        mask="url(#om-ring-mask)"
      />

      {/* Curved letter M */}
      <path
        d="
          M87 73
          Q115 84 144 106
          Q163 91 177 87
          L180 92
          Q160 109 166 144
          L202 303
          L240 144
          Q245 110 223 92
          L226 87
          Q241 92 260 106
          Q289 84 317 73
          L320 78
          Q298 97 286 141
          C306 247 335 407 401 455
          L399 461
          Q366 454 328 461
          L257 263
          L240 328
          Q232 352 251 375
          L252 381
          Q242 388 229 388
          Q222 405 202 425
          Q181 405 175 388
          Q162 388 153 381
          L151 375
          Q169 354 165 335
          L146 262
          L78 461
          Q39 453 5 461
          L2 456
          Q65 411 106 222
          Q119 167 117 141
          Q109 100 85 79
          Z
        "
        fill={logoColor}
        clipPath="url(#om-letter-mask)"
      />

      {/* Gold star */}
      <path
        className="om-star"
        d="
          M202 0
          L211 24
          L239 24
          L217 40
          L225 67
          L202 51
          L179 67
          L187 40
          L165 24
          L194 24
          Z
        "
        fill={starColor}
      />

      {/* Animations */}
      <style>{`
        .om-ring-draw {
          animation: drawRing 1.4s ease-out both;
        }

        .om-letter-reveal {
          transform-origin: 0 0;
          animation: revealLetter 1.2s 0.6s ease-out both;
        }

        .om-star {
          animation: revealStar 0.5s 1.8s ease-out both;
        }

        @keyframes drawRing {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes revealLetter {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }

        @keyframes revealStar {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .om-ring-draw,
          .om-letter-reveal,
          .om-star {
            animation: none;
          }
        }
      `}</style>
    </svg>
  );
}