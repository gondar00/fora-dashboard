import type { IconProps } from "@opal/types";

const SvgForaOctagon = ({ size, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="currentColor"
    {...props}
  >
    <rect
      x="1.5"
      y="1.5"
      width="13"
      height="13"
      rx="3"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text
      x="8"
      y="12"
      textAnchor="middle"
      fill="currentColor"
      stroke="none"
      fontFamily="var(--font-hanken-grotesk), -apple-system, sans-serif"
      fontSize="10"
      fontWeight="800"
    >
      F
    </text>
  </svg>
);
export default SvgForaOctagon;
