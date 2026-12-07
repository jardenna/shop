import type { IconDefaultProps } from './Icon';

const PublishIcon = ({ size, className, ariaHidden }: IconDefaultProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden={ariaHidden}
  >
    <path d="M15.5 10 13 7.5 15.5 5" />
    <path d="M15.861 14A14.5 14.5 0 0 1 12 22a14.48 14.48 0 0 1 0-20 10 10 0 1 0 9.888 11.5" />
    <path d="M19.5 5 22 7.5 19.5 10" />
    <path d="M2 12h8.5" />
  </svg>
);

export default PublishIcon;
