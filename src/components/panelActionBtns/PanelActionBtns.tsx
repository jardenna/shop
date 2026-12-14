import { useLanguage } from '../../features/language/useLanguage';
import { translateKey } from '../../utils/utils';
import Button from '../Button';

interface PanelActionBtnsProps {
  changedValue: string;
  existingValue: string;
  incomingValue: string;
  isKeepBothLoading: boolean;
  isReplaceLoading: boolean;
  onKeepBoth: () => void;
  onKeepCurrent: () => void;
  onReplace: () => void;
}

const PanelActionBtns = ({
  onReplace,
  changedValue,
  existingValue,
  incomingValue,
  onKeepBoth,
  onKeepCurrent,
  isKeepBothLoading,
  isReplaceLoading,
}: PanelActionBtnsProps) => {
  const { language, selectedLanguage } = useLanguage();
  const newValue = translateKey(incomingValue, language);
  const value = translateKey(existingValue, language);

  const buttonTexts = {
    replace: `${language.replace} ${changedValue} ${value} ${language.with} ${changedValue} ${newValue}`,
    keep: `${language.keep} ${changedValue} ${value}`,
    keepBoth: `${language.keepBoth} ${changedValue}${selectedLanguage === 'da' ? 'r' : ''}`,
  };

  return (
    <div className="panel-action-btns">
      <Button onClick={onReplace} showBtnLoader={isReplaceLoading}>
        {buttonTexts.replace}
      </Button>
      <Button variant="secondary" onClick={onKeepCurrent}>
        {buttonTexts.keep}
      </Button>
      <Button
        variant="secondary"
        onClick={onKeepBoth}
        showBtnLoader={isKeepBothLoading}
      >
        {buttonTexts.keepBoth}
      </Button>
    </div>
  );
};

export default PanelActionBtns;
