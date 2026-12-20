import type { IconProps } from "@opal/types";
const SvgForaLogo = ({ size, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="16" height="16" rx="3.5" fill="currentColor" fillOpacity={0.75} />
    <text
      x="8"
      y="12.5"
      textAnchor="middle"
      fontFamily="var(--font-hanken-grotesk), -apple-system, sans-serif"
      fontSize="12"
      fontWeight="800"
      fill="white"
    >
      F
    </text>
  </svg>
);
export default SvgForaLogo;
