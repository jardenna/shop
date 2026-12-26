import { useEffect, useId, useRef } from 'react';
import { useLocation } from 'react-router';
import Button from '../../components/Button';
import Overlay from '../../components/overlay/Overlay';
import Panel from '../../components/panel/Panel';
import TriggerPanelButton from '../../components/panel/TriggerPanelButton';
import { useTogglePanel } from '../../components/panel/useTogglePanel';
import { useLanguage } from '../../features/language/useLanguage';
import { useScrollLock } from '../../hooks/useScrollLock';
import NavContainer from './NavContainer';
import type { NavListProps } from './navLists';

interface MobileNavProps {
  navList: NavListProps[];
  className?: string;
  hidePanelHeading?: boolean;
  unReadCount?: number;
  onLogout?: () => void;
}

const MobileNav = ({
  navList,
  className = '',
  onLogout,
  hidePanelHeading,
  unReadCount,
}: MobileNavProps) => {
  const ariaControlsId = useId();
  const menuButtonRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const { isPanelShown, onTogglePanel, onHidePanel } = useTogglePanel();
  const location = useLocation();

  useScrollLock(isPanelShown);

  useEffect(() => {
    onHidePanel();
  }, [location.pathname]);

  return (
    <>
      <div ref={menuButtonRef} className="position-relative">
        <TriggerPanelButton
          ariaExpanded={isPanelShown}
          onTogglePanel={onTogglePanel}
          ariaLabel={language.main}
          ariaControls={ariaControlsId}
          className="menu-burger"
        >
          <span className="menu-burger-item" aria-hidden />
        </TriggerPanelButton>
      </div>

      <Panel
        portalId="mobile-nav"
        closePanel={onHidePanel}
        isPanelShown={isPanelShown}
        ariaControls={ariaControlsId}
        trapFocus
        ignoreRefs={[menuButtonRef]}
        className="mobile-nav"
        hideCloseBtn
        heading={!hidePanelHeading ? language.menu : undefined}
      >
        <NavContainer
          className={className}
          navList={navList}
          hideAriaHasPopup
          ariaLabel={language.main}
          unReadCount={unReadCount}
        />
        {onLogout && <Button onClick={onLogout}>{language.logout}</Button>}
      </Panel>
      <Overlay isOverlayShown={isPanelShown} />
    </>
  );
};

export default MobileNav;
