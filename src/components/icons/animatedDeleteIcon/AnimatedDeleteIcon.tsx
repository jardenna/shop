import type { IconDefaultProps } from '../Icon';
import './_animated-delete-icon.scss';

const AnimatedDeleteIcon = ({ ariaHidden }: IconDefaultProps) => (
  <svg
    className="animated-delete-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="fit-content"
    height="fit-content"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden={ariaHidden}
  >
    <circle cx="12" cy="12" r="10" />
    <path className="cross-line" d="M16.5 7.5l-9 9" />
    <path className="cross-line" d="M7.5 7.5l9 9" />
  </svg>
);

export default AnimatedDeleteIcon;
