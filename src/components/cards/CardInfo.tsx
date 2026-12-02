import type { ReactNode } from 'react';

interface CardInfoProps {
  children: ReactNode;
}

const CardInfo = ({ children }: CardInfoProps) => (
  <div className="card-info">{children}</div>
);

export default CardInfo;
