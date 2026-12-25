import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  href?: string;
}

/**
 * Recreates Hadala Nig Ltd's signature double-outlined petrol-teal geometric
 * wordmark in crisp vector SVG paired with a refined corporate sub-label.
 */
export function Logo({
  variant = "light",
  compact = false,
  href = "/",
}: LogoProps) {
  const isDark = variant === "dark";

  const outerStroke = isDark ? "#e3f2f7" : "#1b4353";
  const innerStroke = isDark ? "#091e28" : "#ffffff";
  const fill = isDark ? "#2990b3" : "#0e6b8a";
  const subColor = isDark ? "text-mist/80" : "text-steel";

  const svgWidth = compact ? 152 : 178;
  const svgHeight = compact ? 28 : 34;

  const content = (
    <span className="inline-flex flex-col items-start select-none">
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 320 56"
        role="img"
        aria-label="HADALA"
        className="block overflow-visible"
      >
        {/* Outer architectural steel-teal contour */}
        <text
          x="3"
          y="46"
          fontFamily="var(--font-plus-jakarta), 'Arial Black', sans-serif"
          fontSize="50"
          fontWeight="800"
          letterSpacing="5.5"
          fill={fill}
          stroke={outerStroke}
          strokeWidth="10"
          strokeLinejoin="round"
          paintOrder="stroke fill"
        >
          HADALA
        </text>
        {/* Inner crisp double-outline halo matching heritage wordmark */}
        <text
          x="3"
          y="46"
          fontFamily="var(--font-plus-jakarta), 'Arial Black', sans-serif"
          fontSize="50"
          fontWeight="800"
          letterSpacing="5.5"
          fill={fill}
          stroke={innerStroke}
          strokeWidth="4.5"
          strokeLinejoin="round"
          paintOrder="stroke fill"
        >
          HADALA
        </text>
      </svg>
      <span
        className={`mt-0.5 pl-[3px] font-mono text-[9px] font-semibold uppercase tracking-[0.28em] ${subColor}`}
      >
        Nigeria Limited
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label="Hadala Nig Ltd Home"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cerulean"
    >
      {content}
    </Link>
  );
}
