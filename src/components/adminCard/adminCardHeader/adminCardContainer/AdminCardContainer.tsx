import { ErrorBoundary } from 'react-error-boundary';
import AdminPageContainer, {
  type AdminPageContainerProps,
} from '../../../../pages/pageContainer/AdminPageContainer';
import ErrorBoundaryFallback from '../../../ErrorBoundaryFallback';
import './_admin-card-container.scss';

interface AdminCardContainerProps extends AdminPageContainerProps {
  colCount?: 'two' | 'three';
  onReset: () => void;
}

const AdminCardContainer = ({
  heading,
  linkTo,
  linkText,
  variant,
  colCount = 'three',
  children,
  onReset,
}: AdminCardContainerProps) => (
  <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} onReset={onReset}>
    <AdminPageContainer
      heading={heading}
      linkText={linkText}
      linkTo={linkTo}
      variant={variant}
    >
      <section className={`admin-card-container ${colCount}-col`}>
        {children}
      </section>
    </AdminPageContainer>
  </ErrorBoundary>
);

export default AdminCardContainer;
