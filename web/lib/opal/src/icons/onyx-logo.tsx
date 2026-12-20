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
    <path
      d="M8 2C8 2 9 5 9 6.5C9 7.3 8.6 8 8 8C7.4 8 7 7.3 7 6.5C7 5 8 2 8 2Z"
      fill="currentColor"
    />
    <path
      d="M8 14C8 14 7 11 7 9.5C7 8.7 7.4 8 8 8C8.6 8 9 8.7 9 9.5C9 11 8 14 8 14Z"
      fill="currentColor"
    />
    <path
      d="M2 8C2 8 5 7 6.5 7C7.3 7 8 7.4 8 8C8 8.6 7.3 9 6.5 9C5 9 2 8 2 8Z"
      fill="currentColor"
    />
    <path
      d="M14 8C14 8 11 9 9.5 9C8.7 9 8 8.6 8 8C8 7.4 8.7 7 9.5 7C11 7 14 8 14 8Z"
      fill="currentColor"
    />
  </svg>
);
export default SvgForaLogo;
