import { cn } from "@/lib/utils";

interface AOLogoProps {
  size?: number;
  className?: string;
}

export function AOLogo({ size = 36, className }: AOLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer ring */}
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="3" className="text-ao-text" opacity="0.15" />

      {/* Triangle — red fill */}
      <polygon
        points="50,14 82,70 18,70"
        fill="var(--ao-red)"
      />

      {/* Inner triangle cut */}
      <polygon
        points="50,30 70,66 30,66"
        fill="var(--ao-bg)"
        opacity="0.55"
      />

      {/* Omega base arc */}
      <path
        d="M28 80 Q28 72 35 68 L40 66 Q50 82 60 66 L65 68 Q72 72 72 80"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="text-ao-text"
      />
    </svg>
  );
}

/* Compact square badge version */
export function AOBadge({ size = 36, className }: AOLogoProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={cn(
        "flex items-center justify-center rounded-lg bg-ao-red shadow-glow",
        className
      )}
    >
      <svg
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 60 60"
        fill="none"
      >
        {/* Triangle */}
        <polygon points="30,4 56,52 4,52" fill="white" opacity="0.92" />
        {/* Inner cut */}
        <polygon points="30,18 46,48 14,48" fill="var(--ao-red)" />
        {/* Omega line */}
        <path
          d="M14 56 Q14 50 20 47 L24 45 Q30 55 36 45 L40 47 Q46 50 46 56"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
