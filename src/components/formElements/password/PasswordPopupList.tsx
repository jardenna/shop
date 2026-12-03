import { useLanguage } from '../../../features/language/useLanguage';
import { validatePassword } from '../../../formValidation/validatePassword';
import ProgressBar from '../../progressbar/ProgressBar';
import PasswordPopupItem from './PasswordPopupItem';

interface PasswordPopupListProps {
  value: string;
}

const PasswordPopupList = ({ value }: PasswordPopupListProps) => {
  const { language } = useLanguage();
  const passwordRulesList = validatePassword(value);
  const validCount = passwordRulesList.filter((item) => item.isValid).length;
  const progressPercentage = (validCount / passwordRulesList.length) * 100;
  const hiddenPasswordRules = passwordRulesList.every((item) => item.isValid);

  return (
    !hiddenPasswordRules && (
      <div className="password-popup-container">
        <ul className="popup-list">
          {passwordRulesList.map((rule) => (
            <PasswordPopupItem
              key={rule.text}
              isValid={rule.isValid}
              text={language[rule.text]}
            />
          ))}
        </ul>
        <ProgressBar progressPercentage={progressPercentage} />
      </div>
    )
  );
};

export default PasswordPopupList;
