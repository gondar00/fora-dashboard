import type { IconProps } from "@opal/types";

const SvgForaOctagon = ({ size, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8 1.5C8 1.5 9.2 5 9.2 6.8C9.2 7.5 8.7 8 8 8C7.3 8 6.8 7.5 6.8 6.8C6.8 5 8 1.5 8 1.5Z"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 14.5C8 14.5 6.8 11 6.8 9.2C6.8 8.5 7.3 8 8 8C8.7 8 9.2 8.5 9.2 9.2C9.2 11 8 14.5 8 14.5Z"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.5 8C1.5 8 5 6.8 6.8 6.8C7.5 6.8 8 7.3 8 8C8 8.7 7.5 9.2 6.8 9.2C5 9.2 1.5 8 1.5 8Z"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5 8C14.5 8 11 9.2 9.2 9.2C8.5 9.2 8 8.7 8 8C8 7.3 8.5 6.8 9.2 6.8C11 6.8 14.5 8 14.5 8Z"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SvgForaOctagon;
