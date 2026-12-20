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
          <path
            d="M32 6C32 6 37 19 37 26C37 29.5 34.8 32 32 32C29.2 32 27 29.5 27 26C27 19 32 6 32 6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M32 58C32 58 27 45 27 38C27 34.5 29.2 32 32 32C34.8 32 37 34.5 37 38C37 45 32 58 32 58Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6 32C6 32 19 27 26 27C29.5 27 32 29.2 32 32C32 34.8 29.5 37 26 37C19 37 6 32 6 32Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M58 32C58 32 45 37 38 37C34.5 37 32 34.8 32 32C32 29.2 34.5 27 38 27C45 27 58 32 58 32Z"
            stroke="currentColor"
            strokeWidth="2"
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
          <path
            d="M32 6C32 6 37 19 37 26C37 29.5 34.8 32 32 32C29.2 32 27 29.5 27 26C27 19 32 6 32 6Z"
            fill="currentColor"
          />
          <path
            d="M32 58C32 58 27 45 27 38C27 34.5 29.2 32 32 32C34.8 32 37 34.5 37 38C37 45 32 58 32 58Z"
            fill="currentColor"
          />
          <path
            d="M6 32C6 32 19 27 26 27C29.5 27 32 29.2 32 32C32 34.8 29.5 37 26 37C19 37 6 32 6 32Z"
            fill="currentColor"
          />
          <path
            d="M58 32C58 32 45 37 38 37C34.5 37 32 34.8 32 32C32 29.2 34.5 27 38 27C45 27 58 32 58 32Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

export { ForaLoader, type ForaLoaderProps, type LoaderColor };
