export function Logo({ height = 40 }) {
  const width = Math.round(height * 4.1)
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 164 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sklassics placeholder logo"
    >
      {/* Hexagon Monogram Placeholder */}
      <path
        d="M19 3L33.5 11.4V28.6L19 37L4.5 28.6V11.4L19 3Z"
        stroke="#F0F2F5"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <text
        x="19"
        y="25.5"
        textAnchor="middle"
        fill="#F0F2F5"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="17"
      >
        S
      </text>
      {/* Wordmark Placeholder */}
      <text
        x="41"
        y="27"
        fill="#F0F2F5"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="-0.5"
      >
        sklassics
      </text>
    </svg>
  )
}
