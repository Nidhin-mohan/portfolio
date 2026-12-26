// The Chinese fishing nets along the Fort Kochi waterfront.
export default function Kochi() {
  return (
    <svg
      viewBox="0 0 520 370"
      className="mx-auto w-full max-w-[22rem] text-secondary md:max-w-none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <g id="palm" fill="currentColor" strokeWidth="0.8">
          <path d="M0 0Q6-34 -5-69Q4-32 -3 0Z" />
          <path d="M-5-68Q-22-84-34-64Q-23-74-5-68Q-23-71-26-49Q-19-63-5-68Q-17-59-12-44Q-11-58-5-68Q6-59 5-48Q10-63-5-68Q12-73 22-57Q18-76-5-68Q5-84 19-76Q4-89-5-68Q-3-85-14-90Q-6-78-5-68Q-16-86-27-79Q-15-79-5-68Z" />
        </g>
        <path id="gull" d="M0 0q9-3 16 5q3-9 12-10" strokeWidth="2" />
        <pattern id="mesh" patternUnits="userSpaceOnUse" width="6" height="8">
          <path d="M0 4 3 0 6 4 3 8Z" strokeWidth=".5" />
        </pattern>
      </defs>
      <circle cx="153" cy="151" r="67" fill="var(--sun)" stroke="none" />
      <g opacity=".43">
        <path d="M20 209h78m-60-8h31m145-80h49m-36 6h65M360 95h95m-74-6h33m-12 12h66M16 250h103m100 0h282" />
        <use href="#palm" transform="translate(466 248) scale(.83)" />
        <use href="#palm" transform="translate(478 248) scale(-.56 .56)" />
        <use href="#palm" transform="translate(437 248) scale(.52)" />
        <use href="#palm" transform="translate(218 249) scale(-.36 .36)" />
        <path
          fill="currentColor"
          stroke="none"
          d="M47 249l23-2 12-5 8 1 4-3 9 2 6-3 17 7 24-2 4-4 11 2 19-7 15 5 9-3 11 7 12-1 21-7 8 5 9-2 18 5 126-12 6-5 9 1 16-7 13 6 6-3 10 7 7-1 17 15 10 3Z"
        />
      </g>
      <g>
        <use href="#gull" transform="translate(161 53) rotate(-9) scale(.85)" />
        <use href="#gull" transform="translate(205 69) rotate(13) scale(.56)" />
        <use href="#gull" transform="translate(233 41) rotate(-7) scale(.46)" />
      </g>
      <g stroke="var(--background)" strokeWidth="4">
        <path
          d="M65 147Q180 137 302 180L169 214Q108 208 65 147Z"
          stroke="currentColor"
          fill="var(--background)"
        />
        <path
          d="M65 147Q175 158 302 180L169 214Q108 208 65 147Z"
          stroke="currentColor"
          fill="url(#mesh)"
          strokeWidth="1"
        />
        <path
          d="M65 147Q142 180 169 214L302 180Q179 166 65 147Z"
          fill="url(#mesh)"
          strokeWidth="1"
        />
        <path
          d="M69 146Q179 110 314 45M107 144Q199 124 314 45M169 214Q253 145 314 45M220 184Q274 123 314 45"
          strokeWidth="3"
        />
      </g>
      <g strokeWidth="1.35">
        <path d="M69 146Q179 110 314 45M107 144Q199 124 314 45M169 214Q253 145 314 45M220 184Q274 123 314 45M311 57Q353 130 448 190M311 57Q352 139 396 181M305 123L374 183M305 123L264 169M315 37Q341 160 410 233" />
        <path
          d="M282 232L300 177 323 233M295 231L304 178 343 234M282 205h46M297 205l26 27M298 232l21-26M368 231v-28m17 29v-25m-22-3 27 4"
          strokeWidth="3"
        />
        <path
          d="M58 147Q159 130 300 178L461 191M169 215Q222 170 300 178M299 179L316 28"
          strokeWidth="4"
        />
        <path d="M315 43L300 177M294 173L301 119M317 34l4-8m-12 16 10 2m-11 2 10 2m-20 126 10 2m-11 2 11 2M58 146l-6 2m116 64-5 8" />
        {[394, 413, 435, 450].map((x, i) => (
          <g key={x} transform={`translate(${x} ${186 + i})`}>
            <path d="M0 0l-4 25L3 26Z" />
            <path d="M-5 25l7-2 3 6-6 4-5-3Z" fill="currentColor" />
          </g>
        ))}
        <path d="M258 229L472 234 460 240 259 236Z" fill="currentColor" />
        <path
          d="M272 235l-3 37m15-37 3 31m39-31-3 45m19-45 3 33m32-32 2 32m34-31-3 41m15-41 3 32m25-32-2 29"
          strokeWidth="4"
        />
        <path
          d="M271 263l54-28m-39 0 37 34m18-34 37 26m0-26-34 29m34 0 35-27m-36 0 33 27m3-27 39 24m-25 0 25-24"
          strokeWidth="2"
        />
        <path d="M75 267q34 7 72-1l-10 8H85Z" fill="currentColor" />
        <path d="M92 268l5-7h20l8 8m-17-9v-15m-8 17v7m16-7v7" />
      </g>
      <g opacity=".65">
        {Array.from({ length: 94 }, (_, i) => {
          const y = (i * 37) % 90;
          const x = 15 + y * 0.8 + ((i * 137.6) % (440 - y * 1.45));
          return (
            <path
              key={i}
              d={`M${x} ${255 + y}h${5 + ((i * 23) % 46)}`}
              opacity={1 - y / 110}
            />
          );
        })}
        <path
          strokeWidth="2"
          d="M268 277h21m26 8h19m-22 8h14m-45 7h11m76-25h14m17 8h26m-22 7h15m-9 6h12M84 279h43m-27 6h34"
        />
      </g>
    </svg>
  );
}
