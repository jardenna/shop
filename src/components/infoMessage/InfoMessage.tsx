import type { ReactNode } from 'react';
import type { IconNameValue } from '../../shared/types';
import Icon from '../icons/Icon';
import { toastTypeConfig, type ToastTypes } from '../toast/toastConfig';
import './_info-message.scss';

interface InfoMessageProps {
  message: ReactNode;
  type: ToastTypes;
  customIconName?: IconNameValue;
}

const InfoMessage = ({ message, type, customIconName }: InfoMessageProps) => {
  const { iconName, role } = toastTypeConfig[type];

  return (
    <div className={`info-message ${type}`} role={role}>
      <Icon iconName={customIconName ?? iconName} />
      <p>{message}</p>
    </div>
  );
};

export default InfoMessage;
