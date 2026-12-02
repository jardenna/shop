import Icon from '../icons/Icon';
import { toastTypeConfig, type ToastTypes } from '../toast/toastConfig';
import './_info-message.scss';

interface InfoMessageProps {
  message: string;
  type: ToastTypes;
}

const InfoMessage = ({ message, type }: InfoMessageProps) => {
  const { iconName, role } = toastTypeConfig[type];

  return (
    <div className={`info-message ${type}`} role={role}>
      <Icon iconName={iconName} />
      <p>{message}</p>
    </div>
  );
};

export default InfoMessage;
