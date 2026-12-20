import type { IconProps } from "@opal/types";
const SvgForaWordmark = ({ size, ...props }: IconProps) => (
  <svg
    height={size}
    viewBox="0 0 120 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <text
      x="0"
      y="50"
      fontFamily="var(--font-hanken-grotesk), 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif"
      fontSize="52"
      fontWeight="700"
      fill="var(--theme-primary-05)"
      letterSpacing="-1"
    >
      Fora
    </text>
  </svg>
);
export default SvgForaWordmark;
