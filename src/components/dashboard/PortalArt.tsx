// Isometric server racks in the site's iris and paper palette.
export function PortalArt() {
  return (
    <aside
      aria-hidden="true"
      className="relative hidden overflow-hidden rounded-3xl bg-iris text-white lg:flex lg:flex-col lg:items-center lg:justify-center"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 700 900"
        fill="none"
      >
        <defs>
          <linearGradient id="sky" x1="0" x2="0.9" y2="1">
            <stop stopColor="var(--iris)" />
            <stop offset="1" stopColor="var(--iris-deep)" />
          </linearGradient>
          <pattern id="grid" width="96" height="48" patternUnits="userSpaceOnUse">
            <path d="M0 24 48 0 96 24 48 48Z" stroke="white" strokeOpacity=".1" />
            <circle cx="48" r="2" fill="white" opacity=".35" />
          </pattern>
          <radialGradient id="veil">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="fade">
            <ellipse cx="350" cy="410" rx="515" ry="440" fill="url(#veil)" />
          </mask>
        </defs>
        <path fill="url(#sky)" d="M0 0H700V900H0z" />
        <path fill="url(#grid)" mask="url(#fade)" d="M0 0H700V900H0z" />
      </svg>
      <div className="relative w-full max-w-xl px-8">
        <svg viewBox="0 0 540 398" className="w-full" fill="none">
          <defs>
            <linearGradient id="side">
              <stop stopColor="var(--iris-soft)" />
              <stop offset="1" stopColor="white" stopOpacity=".5" />
            </linearGradient>
            <g id="tray">
              <rect width="92" height="24" rx="4" fill="var(--iris-deep)" />
              <path
                d="M9 8h36m-36 4h36M9 16h36"
                stroke="white"
                opacity=".4"
                strokeLinecap="round"
              />
              <circle cx="71" cy="12" r="3" fill="var(--mint)" />
              <circle cx="81" cy="12" r="3" fill="white" />
            </g>
          </defs>
          <g stroke="white" strokeLinejoin="round">
            <path
              opacity=".3"
              d="M-20 259 252 395Q270 403 288 395L560 259M-20 220 252 356Q270 364 288 356L560 220"
            />
            <path
              d="M270 72 510 192Q524 199 510 206L284 319Q270 326 256 319L30 206Q16 199 30 192Z"
              fill="white"
              fillOpacity=".08"
              transform="translate(0 46)"
            />
            <path
              d="M270 72 510 192Q524 199 510 206L284 319Q270 326 256 319L30 206Q16 199 30 192Z"
              fill="var(--iris)"
              transform="translate(0 34)"
            />
            <path d="m60 248 86 43 24-12m309-31-86 43-24-12m-99 53v-43" strokeWidth="2" />
          </g>
          {[
            [-1, 4],
            [1, 4],
            [0, 6],
          ].map(([side = 0, count = 4]) => {
            const base = side ? 230 : 294;
            const height = count * 29 + 12;
            return (
              <g key={side} transform={`translate(${270 + side * 119} ${base - height})`}>
                <path
                  d={`M-53 0 0-27 53 0V${height}l-53 27-53-27Z`}
                  fill="white"
                  stroke="white"
                  strokeLinejoin="round"
                  strokeWidth="4"
                />
                <g transform="matrix(1 .5 0 1 -53 0)">
                  <path fill="var(--iris-soft)" d={`M0 0h53v${height}H0Z`} />
                </g>
                <g transform="matrix(1 -.5 0 1 0 26.5)">
                  <rect width="53" height={height} fill="url(#side)" />
                  {Array.from({ length: 8 }, (_, i) => (
                    <path
                      key={i}
                      d={`M${9 + i * 5} 10v${height - 20}`}
                      stroke="var(--iris)"
                      strokeOpacity=".35"
                      strokeWidth="2"
                    />
                  ))}
                </g>
                <g transform="matrix(.5 .25 0 1 -50 8)">
                  {Array.from({ length: count }, (_, i) => (
                    <use key={i} href="#tray" y={i * 29} />
                  ))}
                </g>
                <path d="M-24 0 0-12 24 0 0 12Z" fill="var(--iris-soft)" />
                <path d="M-12 0 0-6 12 0 0 6Z" fill="var(--iris)" />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="relative mt-8 max-w-md px-6 text-center">
        <p className="heading">Your infrastructure in one place</p>
        <p className="mt-3 text-sm leading-relaxed text-iris-soft">
          Check your plans, track renewals and review invoices from your customer dashboard.
        </p>
      </div>
    </aside>
  );
}
