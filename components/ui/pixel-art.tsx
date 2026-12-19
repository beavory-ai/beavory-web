const BUS = "M64 210h352M140 90v40l100 50 100-50V90M140 330v-40l100-50 100 50v40";

export function CoreDiagram() {
  return (
    <svg aria-hidden viewBox="0 0 480 420" className="absolute inset-0 size-full" shapeRendering="crispEdges">
      <defs>
        <pattern id="vents" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#000" opacity=".55" />
        </pattern>
        <g id="chip">
          <path d="M0 0v26l126 64 126-64V0L126-64Z" stroke="currentColor" />
          <path d="m0 0 126 64L252 0v26L126 90 0 26Z" fill="url(#vents)" />
          <path d="m0 0 126 64L252 0M126 64v26" fill="none" stroke="currentColor" />
          <path d="m18 0 108 55L234 0 126-55Z" stroke="currentColor" strokeDasharray="2 4" fill="none" />
          <path d="M14 14v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10m6-7v10" stroke="currentColor" strokeWidth="3" />
          <path d="M235 16v8m-8-4v8m-8-4v8" stroke="#ff8957" strokeWidth="4" />
        </g>
      </defs>
      <g fill="none">
        <path stroke="#404040" strokeWidth="2" strokeDasharray="4 4" d={BUS} />
        <path d={BUS} stroke="#ff793c" strokeWidth="4" strokeDasharray="10 90" className="core-pulse" />
      </g>
      <g transform="translate(72 63) scale(.7)">
        <use href="#chip" x="114" y="287" color="#776f69" fill="#101010" />
        <use href="#chip" x="114" y="201" color="#ff9661" fill="#e5480d" />
        <use href="#chip" x="114" y="115" color="#e4dfd9" fill="#181818" />
        <path d="m240 79 60 30v13l-60 30-60-30v-13Zm0 9-44 22 44 22 44-22Z" fill="#fff" fillRule="evenodd" />
        <path d="m240 93 8 12 24 4-24 5-8 12-8-12-24-5 24-4Z" fill="#ff692b" />
      </g>
    </svg>
  );
}
