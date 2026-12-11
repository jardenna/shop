import type { ReactNode } from 'react';

interface FooterProps {
  children: ReactNode;
  className?: string;
  fixedFooter?: boolean;
}

const Footer = ({ children, className = '', fixedFooter }: FooterProps) => (
  <footer
    className={`footer ${fixedFooter ? 'fixed-bottom-footer' : ''} ${className}`}
  >
    {children}
  </footer>
);

export default Footer;
