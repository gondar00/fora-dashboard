import type { IconProps } from "@opal/types";
const SvgForaLogo = ({ size, ...props }: IconProps) => (
  <svg
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="64" height="64" rx="14" fill="var(--theme-primary-05)" />
    <text
      x="32"
      y="48"
      textAnchor="middle"
      fontFamily="var(--font-hanken-grotesk), -apple-system, BlinkMacSystemFont, sans-serif"
      fontSize="46"
      fontWeight="800"
      fill="white"
    >
      F
    </text>
  </svg>
);
export default SvgForaLogo;
