import React from "react";

interface HarbourLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function HarbourLogo({ variant = "dark", compact = false }: HarbourLogoProps) {
  const fill = variant === "light" ? "#FFFFFF" : "#061A36";
  const subFill = variant === "light" ? "#CBD5E1" : "#475569";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 32 : 36}
        viewBox="0 0 72 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="11" height="68" rx="5.5" fill={fill} />
        <rect x="21" y="4" width="11" height="30" rx="5.5" fill={fill} />
        <rect x="21" y="42" width="11" height="30" rx="5.5" fill={fill} />
        <rect x="40" y="4" width="11" height="44" rx="5.5" fill={fill} />
        <rect x="40" y="54" width="11" height="18" rx="5.5" fill={fill} />
        <rect x="57" y="4" width="11" height="68" rx="5.5" fill={fill} />
        <rect x="16" y="32" width="40" height="8" rx="4" fill="#0284C7" opacity="0.92" />
      </svg>
      <span className="flex flex-col leading-[1.05]">
        <span
          className="font-display text-base sm:text-lg font-bold tracking-tight"
          style={{ color: fill }}
        >
          HARBOUR HEAVEN
        </span>
        <span
          className="font-mono-tech text-[10px] tracking-[0.12em] uppercase"
          style={{ color: subFill }}
        >
          SUPPLY &amp; INVENTORY
        </span>
      </span>
    </span>
  );
}
