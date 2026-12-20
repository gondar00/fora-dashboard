import type { IconProps } from "@opal/types";
const SvgForaLogo = ({ size, ...props }: IconProps) => (
  <svg
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M32 8C32 8 36 20 36 26C36 29 34.2 31 32 31C29.8 31 28 29 28 26C28 20 32 8 32 8Z"
      fill="var(--theme-primary-05)"
    />
    <path
      d="M32 56C32 56 28 44 28 38C28 35 29.8 33 32 33C34.2 33 36 35 36 38C36 44 32 56 32 56Z"
      fill="var(--theme-primary-05)"
    />
    <path
      d="M8 32C8 32 20 28 26 28C29 28 31 29.8 31 32C31 34.2 29 36 26 36C20 36 8 32 8 32Z"
      fill="var(--theme-primary-05)"
    />
    <path
      d="M56 32C56 32 44 36 38 36C35 36 33 34.2 33 32C33 29.8 35 28 38 28C44 28 56 32 56 32Z"
      fill="var(--theme-primary-05)"
    />
  </svg>
);
export default SvgForaLogo;
