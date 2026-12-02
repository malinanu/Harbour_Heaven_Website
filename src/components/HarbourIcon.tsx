import React from "react";
import {
  Sparkles,
  AlertTriangle,
  Coffee,
  Cross,
  ShieldCheck,
  Package,
} from "lucide-react";
import type { CategoryIconKey } from "@/data/harbourData";

interface HarbourIconProps {
  name: CategoryIconKey;
  className?: string;
}

export function HarbourIcon({ name, className = "w-6 h-6" }: HarbourIconProps) {
  switch (name) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "warning":
      return <AlertTriangle className={className} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={className} aria-hidden="true" />;
    case "firstAid":
      return <Cross className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "package":
    default:
      return <Package className={className} aria-hidden="true" />;
  }
}
