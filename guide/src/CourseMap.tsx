import { TUTORIALS, routeHash, type Tutorial } from "./content";
import { PixelIcon, pixelRects } from "./PixelIcon";
import { useStore } from "./store";

/* The course map from docs/images/course-map.svg, rebuilt for the guide: every stop is a link,
   cleared stops turn green and the next stop to play glows yellow. */

const STOPS: { slug: string; x: number; y: number; label: string; side?: "left" }[] = [
  { slug: "setup", x: 90, y: 130, label: "Setup" },
  { slug: "website", x: 270, y: 130, label: "Website" },
  { slug: "web-app", x: 450, y: 130, label: "Web app" },
  { slug: "mcp", x: 630, y: 130, label: "MCP server" },
  { slug: "oauth", x: 855, y: 205, label: "Login", side: "left" },
  { slug: "tunnel", x: 620, y: 280, label: "Home tunnel" },
  { slug: "your-own", x: 360, y: 280, label: "Your own idea" },
  { slug: "capstone", x: 110, y: 280, label: "Capstone" },
];

export function CourseMap() {
  const { done } = useStore();
  const byslug = Object.fromEntries(TUTORIALS.map((t) => [t.slug, t])) as Record<string, Tutorial>;
  const cleared = (t: Tutorial) => (done[t.slug]?.length ?? 0) >= t.steps.length;
  const next = STOPS.find((s) => !cleared(byslug[s.slug]))?.slug;

  return (
    <svg className="course-map" viewBox="20 70 900 270" role="group" aria-label="Course map">
      <path
        d="M90 130H780Q855 130 855 205Q855 280 780 280H110"
        fill="none"
        stroke="var(--line-2)"
        strokeWidth="8"
        strokeDasharray="8 14"
      />
      {STOPS.map((s) => {
        const t = byslug[s.slug];
        const isCleared = cleared(t);
        const isNext = s.slug === next;
        const state = isCleared ? "is-cleared" : isNext ? "is-next" : "";
        const status = isCleared ? "cleared" : isNext ? "next up" : "not started";
        return (
          <a
            key={s.slug}
            href={routeHash(t.slug, 0)}
            className={`map-stop ${state}`}
            aria-label={`Tutorial ${t.num}: ${t.short} (${status})`}
          >
            <g transform={`translate(${s.x} ${s.y})`}>
              <rect className="map-tile" x={-34} y={-34} width={68} height={68} rx={6} />
              <g className="map-icon" transform="translate(-24 -24)">
                {pixelRects(isCleared ? "check" : t.slug, isNext ? "#fff7cc" : "var(--sun)", 4, s.slug)}
              </g>
              {s.side === "left" ? (
                <>
                  <text className="map-num" x={-50} y={-10} textAnchor="end">
                    {t.num}
                  </text>
                  <text className="map-label" x={-50} y={12} textAnchor="end">
                    {s.label}
                  </text>
                </>
              ) : (
                <>
                  <text className="map-num" y={-46} textAnchor="middle">
                    {t.num}
                  </text>
                  <text className="map-label" y={58} textAnchor="middle">
                    {s.label}
                  </text>
                </>
              )}
            </g>
          </a>
        );
      })}
    </svg>
  );
}

/** Phones: the same journey as a vertical trail. */
export function CourseMapVertical() {
  const { done } = useStore();
  const byslug = Object.fromEntries(TUTORIALS.map((t) => [t.slug, t])) as Record<string, Tutorial>;
  const cleared = (t: Tutorial) => (done[t.slug]?.length ?? 0) >= t.steps.length;
  const next = STOPS.find((s) => !cleared(byslug[s.slug]))?.slug;
  return (
    <ol className="map-v" aria-label="Course map">
      {STOPS.map((s) => {
        const t = byslug[s.slug];
        const isCleared = cleared(t);
        const isNext = s.slug === next;
        return (
          <li key={s.slug} className={isCleared ? "is-cleared" : isNext ? "is-next" : ""}>
            <a href={routeHash(t.slug, 0)}>
              <span className="map-v-tile">
                <span className="map-v-num" aria-hidden="true">{t.num}</span>
                <PixelIcon name={isCleared ? "check" : t.slug} size={30} accent={isNext ? "#fff7cc" : undefined} />
              </span>
              <span className="map-v-name">
                <span className="sr-only">Tutorial {t.num}: </span>
                {s.label}
                {(isCleared || isNext) && <span className="map-v-status">{isCleared ? " · cleared" : " · next up"}</span>}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
