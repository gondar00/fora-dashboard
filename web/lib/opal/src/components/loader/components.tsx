"use client";

import "@opal/components/loader/styles.css";
import { cn } from "@opal/utils";
import { useOpalStrings } from "@opal/strings";

// Marks render in `currentColor`, so color is applied as a text token.
// Default is the neutral `border-02`. Pass `color` to override, or
// `"inherit"` to set no class and let the ambient text color flow through.
type LoaderColor =
  | "inherit"
  | "border-02"
  | "text-02"
  | "text-03"
  | "text-04"
  | "text-05"
  | "status-error-05"
  | "status-success-05"
  | "status-warning-05";

const COLOR_CLASS: Record<LoaderColor, string> = {
  inherit: "",
  "border-02": "text-border-02",
  "text-02": "text-text-02",
  "text-03": "text-text-03",
  "text-04": "text-text-04",
  "text-05": "text-text-05",
  "status-error-05": "text-status-error-05",
  "status-success-05": "text-status-success-05",
  "status-warning-05": "text-status-warning-05",
};

interface ForaLoaderProps {
  /** Size of the animated mark, in pixels. @default 64 */
  size?: number;

  /** Mark color token. @default "border-02" */
  color?: LoaderColor;
}

function ForaLoader({ size = 64, color = "border-02" }: ForaLoaderProps) {
  const strings = useOpalStrings();
  return (
    <div
      role="status"
      aria-label={strings.loading}
      className={cn("relative shrink-0", COLOR_CLASS[color])}
      style={{ width: size, height: size }}
    >
      <div className="opal-loader-rotator">
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opal-loader-layer opal-loader-outline"
        >
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="12"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opal-loader-layer opal-loader-mark"
        >
          <rect width="64" height="64" rx="14" fill="currentColor" />
          <text
            x="32"
            y="46"
            textAnchor="middle"
            fontFamily="var(--font-hanken-grotesk), -apple-system, sans-serif"
            fontSize="40"
            fontWeight="800"
            fill="white"
          >
            F
          </text>
        </svg>
      </div>
    </div>
  );
}

export { ForaLoader, type ForaLoaderProps, type LoaderColor };
