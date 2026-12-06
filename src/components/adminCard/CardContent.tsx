import type { ReactNode } from 'react';
import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import { translateKey } from '../../utils/utils';

interface CardContentProps {
  children: ReactNode;
  className?: string;
  heading?: string;
  status?: Status;
}

const CardContent = ({
  children,
  className = '',
  heading,
  status,
}: CardContentProps) => {
  const { language } = useLanguage();

  return (
    <article className={`admin-card ${className}`}>
      <span className="card-top-line" aria-hidden={true} />
      <div className="admin-card-content">
        {heading && (
          <div className="admin-card-title">
            <p className={status !== 'Published' ? 'chip warning' : ''}>
              {heading}{' '}
              {status !== 'Published' && `(${translateKey(status, language)})`}
            </p>
          </div>
        )}
        {children}
      </div>
    </article>
  );
};

export default CardContent;
