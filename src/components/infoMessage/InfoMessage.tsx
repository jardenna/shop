import type { ReactNode } from 'react';
import type { IconNameValue } from '../../shared/types';
import Icon from '../icons/Icon';
import { toastTypeConfig, type ToastTypes } from '../toast/toastConfig';
import './_info-message.scss';

interface InfoMessageProps {
  children: ReactNode;
  type: ToastTypes;
  customIconName?: IconNameValue;
}

const InfoMessage = ({ children, type, customIconName }: InfoMessageProps) => {
  const { iconName, role } = toastTypeConfig[type];

  return (
    <div className={`info-message ${type}`} role={role}>
      <Icon iconName={customIconName ?? iconName} />
      {children}
    </div>
  );
};

export default InfoMessage;
