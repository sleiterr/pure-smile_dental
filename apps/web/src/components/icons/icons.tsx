import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const ToothIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="22"
    viewBox="0 0 20 22"
    fill="none"
    {...props}
  >
    <path
      d="M3.45298 2.30485C6.25298 0.304847 8.55298 1.30485 9.95298 2.30485C11.353 1.30485 13.653 0.304847 16.453 2.30485C20.053 5.00485 18.653 10.0048 17.453 13.1048C16.553 15.4048 15.953 20.3048 13.453 20.3048C11.053 20.3048 11.353 15.6048 9.95298 15.6048C8.55298 15.6048 8.85298 20.3048 6.45298 20.3048C3.95298 20.3048 3.35298 15.4048 2.45298 13.1048C1.25298 10.0048 -0.147018 5.00485 3.45298 2.30485Z"
      strokeWidth="2.3"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

export const PriceListIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="20"
    viewBox="0 0 18 20"
    fill="none"
    {...props}
  >
    <path
      d="M4.6 5.8H13M4.6 10.6H13M2.56 1H15.04C15.9016 1 16.6 1.80589 16.6 2.8V19L14 17.2L11.4 19L8.8 17.2L6.2 19L3.6 17.2L1 19V2.8C1 1.80589 1.69844 1 2.56 1Z"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);
