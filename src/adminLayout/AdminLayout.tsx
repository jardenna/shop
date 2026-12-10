import { useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from 'react-router';
import { useAppDispatch } from '../app/hooks';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import SkipLink from '../components/skipLinks/SkipLinks';
import { useGetReviewsCountQuery } from '../features/adminReviews/reviewsApiSlice';
import { useLogoutMutation } from '../features/auth/authApiSlice';
import { useLanguage } from '../features/language/useLanguage';
import { clearErrorToasts } from '../features/toastSlice';
import { localStorageKeys, useLocalStorage } from '../hooks/useLocalStorage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ShopPath } from '../layout/nav/navConstants';
import AdminHeader from './AdminHeader';
import './adminLayout.styles.scss';
import Aside from './aside/Aside';

const AdminLayout = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [logout] = useLogoutMutation();
  const { isMobileSize, isLargeTabletSize } = useMediaQuery();

  const dispatch = useAppDispatch();

  // Clear all popups whenever the user navigates
  useEffect(() => {
    dispatch(clearErrorToasts());
  }, [pathname, dispatch]);

  const [isMenuCollapsed, setIsMenuCollapsed] = useLocalStorage(
    localStorageKeys.menuCollapsed,
    false,
  );

  const handleLogout = () => {
    logout();
    navigate(`/${ShopPath.Login}`);
  };

  const handleCollapseMenu = () => {
    setIsMenuCollapsed(!isMenuCollapsed);
  };

  const { data: unReadCount } = useGetReviewsCountQuery();

  return (
    <div className="main-container admin-container">
      {!isMobileSize && <SkipLink />}
      <AdminHeader
        onLogout={handleLogout}
        isLargeTabletSize={isLargeTabletSize}
        unReadCount={unReadCount?.unreadCount}
      />
      <div className="main">
        {!isLargeTabletSize && (
          <Aside
            unReadCount={unReadCount?.unreadCount}
            isShown={isMenuCollapsed}
            onTogglePanel={handleCollapseMenu}
            ariaLabel={
              isMenuCollapsed ? language.expandMenu : language.collapseMenu
            }
          />
        )}
        <ErrorBoundary FallbackComponent={ErrorBoundaryFallback}>
          <main id="main" className="admin">
            <Outlet />
          </main>
        </ErrorBoundary>
      </div>
      <ScrollRestoration />
    </div>
  );
};

export default AdminLayout;
