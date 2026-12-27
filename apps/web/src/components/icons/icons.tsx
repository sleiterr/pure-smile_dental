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

//? About Icon
export const VerifiedIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      d="M6.60757 3.66247L5.34631 3.60353C4.3655 3.55769 3.55781 4.36538 3.60365 5.34618L3.66259 6.60744C3.68576 7.10314 3.48684 7.58337 3.11995 7.91749L2.18642 8.76765C1.46048 9.42882 1.46048 10.571 2.18642 11.2322L3.11995 12.0823C3.48684 12.4164 3.68576 12.8967 3.66259 13.3924L3.60365 14.6537C3.55781 15.6344 4.3655 16.4422 5.3463 16.3963L6.60757 16.3373C7.10326 16.3142 7.58349 16.5131 7.91762 16.88L8.76777 17.8135C9.42894 18.5395 10.5711 18.5395 11.2323 17.8135L12.0824 16.88C12.4165 16.5131 12.8968 16.3142 13.3925 16.3373L14.6538 16.3963C15.6345 16.4422 16.4423 15.6344 16.3964 14.6537L16.3374 13.3924C16.3143 12.8967 16.5132 12.4164 16.8801 12.0823L17.8136 11.2322C18.5396 10.571 18.5396 9.42882 17.8136 8.76765L16.8801 7.91749C16.5132 7.58337 16.3143 7.10314 16.3374 6.60744L16.3964 5.34619C16.4423 4.36538 15.6345 3.55769 14.6538 3.60353L13.3925 3.66247C12.8968 3.68564 12.4165 3.48672 12.0824 3.11983L11.2323 2.1863C10.5711 1.46036 9.42894 1.46036 8.76777 2.1863L7.91762 3.11983C7.58349 3.48672 7.10326 3.68564 6.60757 3.66247Z"
      strokeWidth="1.25"
      stroke="currentColor"
    />
    <path
      d="M7.5 9.99992L9.16667 11.6666L12.5 8.33325"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

//? Rating Icon
export const StarIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="8 8 20 19"
    fill="none"
    {...props}
  >
    <path
      d="M18 9L20.7834 14.602L27 15.4962L22.5054 19.8485L23.5668 26L18 23.0913L12.4332 26L13.4946 19.8485L9 15.4962L15.2166 14.602L18 9Z"
      strokeWidth="1.8"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

export const UserIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M12 8C12 9.65685 10.6569 11 9 11C7.34315 11 6 9.65685 6 8C6 6.34315 7.34315 5 9 5C10.6569 5 12 6.34315 12 8Z"
      strokeWidth="1.8"
      stroke="currentColor"
    />
    <path
      d="M3.5 19C3.85 15.88 5.65 14 9 14C12.35 14 14.15 15.88 14.5 19"
      strokeWidth="1.8"
      strokeLinecap="round"
      stroke="currentColor"
    />
    <path
      d="M15.5 6.5C16.163 6.5 16.7989 6.76339 17.2678 7.23223C17.7366 7.70107 18 8.33696 18 9C18 9.66304 17.7366 10.2989 17.2678 10.7678C16.7989 11.2366 16.163 11.5 15.5 11.5M17 14C19.1 14.35 20.3 15.65 20.5 17.5"
      strokeWidth="1.8"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
);

export const TrophyIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M7 4H17V8.5C17 11.54 14.76 14 12 14C9.24 14 7 11.54 7 8.5V4Z"
      strokeWidth="1.8"
      strokeLinejoin="round"
      stroke="currentColor"
    />
    <path
      d="M7 6H4.5V8.25C4.5 11.15 6.07 13 8.5 13M17 6H19.5V8.25C19.5 11.15 17.93 13 15.5 13M12 14V17M8.5 20H15.5M9.5 17H14.5"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

export const HealthyToothIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M7.39999 5.19998C8.54999 3.64998 10.52 3.64998 12 4.64998C13.48 3.64998 15.45 3.64998 16.6 5.19998C18.3 7.49998 16.85 10.8 15.9 12.85C15.18 14.4 14.7 17.1 13.55 17.1C12.5 17.1 12.5 15 11.5 15C10.5 15 10.55 17.1 9.49999 17.1C8.34999 17.1 7.86999 14.4 7.14999 12.85C6.19999 10.8 5.69999 7.49998 7.39999 5.19998Z"
      strokeWidth="1.7"
      strokeLinejoin="round"
      stroke="currentColor"
    />
    <path
      d="M15.8 5.7001L16.9 6.8001L19.1 4.6001"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 23 23"
    fill="none"
    {...props}
  >
    <path
      d="M11.5 0C5.152 0 0 5.152 0 11.5C0 17.848 5.152 23 11.5 23C17.848 23 23 17.848 23 11.5C23 5.152 17.848 0 11.5 0ZM8.3835 16.4335L4.255 12.305C3.8065 11.8565 3.8065 11.132 4.255 10.6835C4.7035 10.235 5.428 10.235 5.8765 10.6835L9.2 13.9955L17.112 6.0835C17.5605 5.635 18.285 5.635 18.7335 6.0835C19.182 6.532 19.182 7.2565 18.7335 7.705L10.005 16.4335C9.568 16.882 8.832 16.882 8.3835 16.4335Z"
      fill="currentColor"
    />
  </svg>
);

export const PhoneIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
    fill="currentColor"
    {...props}
  >
    <path
      d="M13.1995 10.6495L9.93922 11.2812C7.73704 10.1759 6.37672 8.90625 5.58505 6.92708L6.19459 3.65742L5.04238 0.59375H2.07289C1.18026 0.59375 0.477328 1.33141 0.610644 2.21404C0.943461 4.4175 1.9248 8.41265 4.79338 11.2812C7.80583 14.2937 12.1446 15.6009 14.5325 16.1205C15.4546 16.3212 16.2726 15.6018 16.2726 14.6581V11.8205L13.1995 10.6495Z"
      fill="currentColor"
      strokeWidth="1.1875"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
);

export const PatientIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    {...props}
  >
    <path
      d="M30 19C30 22.3137 27.3137 25 24 25C20.6863 25 18 22.3137 18 19C18 15.6863 20.6863 13 24 13C27.3137 13 30 15.6863 30 19Z"
      strokeWidth="1.8"
      stroke="currentColor"
    />
    <path
      d="M14.5 34C15.2 29 18.3 26 24 26C29.7 26 32.8 29 33.5 34"
      strokeWidth="1.8"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
);

export const DentalCareIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    {...props}
  >
    <path
      d="M18 15.4999C20.6 13.5999 22.8 14.5999 24 15.4999C25.2 14.5999 27.4 13.5999 30 15.4999C33.6 18.1999 32.4 22.9999 31.2 26.1999C30.3 28.6999 29.9 33.4999 27.4 33.4999C25.1 33.4999 25.3 28.9999 24 28.9999C22.7 28.9999 22.9 33.4999 20.6 33.4999C18.1 33.4999 17.7 28.6999 16.8 26.1999C15.6 22.9999 14.4 18.1999 18 15.4999Z"
      strokeWidth="1.7"
      stroke="currentColor"
    />
    <path
      d="M32 13V15.5M32 15.5V18M32 15.5H29.5M32 15.5H34.5"
      strokeWidth="1.6"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
);

export const PatientCareIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    {...props}
  >
    <path
      d="M24 34C24 34 15 28.6 15 22.3C15 19.1 17.2 17 20 17C22 17 23.3 18.1 24 19.4C24.7 18.1 26 17 28 17C30.8 17 33 19.1 33 22.3C33 28.6 24 34 24 34Z"
      strokeWidth="1.8"
      stroke="currentColor"
    />
    <path
      d="M16 31C14.2 31.5 13 32.5 12.5 34M32 31C33.8 31.5 35 32.5 35.5 34"
      strokeWidth="1.5"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
);

export const ProtectionIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    {...props}
  >
    <path
      d="M24 13.5L34 17V24.5C34 30.5 29.8 34.5 24 36.3C18.2 34.5 14 30.5 14 24.5V17L24 13.5Z"
      strokeWidth="1.8"
      stroke="currentColor"
    />
    <path
      d="M19.5 24L22.5 27L28.5 21"
      strokeWidth="1.8"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
);

export const ArrowIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 14 12"
    fill="none"
    {...props}
  >
    <path
      fill="currentColor"
      d="M5.72728 11.4545L1.12057e-05 5.72726L5.72728 -1.62125e-05L6.71166 0.971574L2.6591 5.02413H13.1548V6.43038H2.6591L6.71166 10.4702L5.72728 11.4545Z"
    />
  </svg>
);
