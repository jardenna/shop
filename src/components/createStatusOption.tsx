import type { Status } from '../app/api/apiTypes/adminApiTypes';
import type { Language, StatusOptionsProps } from '../shared/types';
import { translateKey } from '../utils/utils';

interface CreateStatusOptionProps {
  language: Language;
  name: string;
  status: Status;
  value: string;
  translationKey?: string;
}

const createStatusOption = ({
  name,
  value,
  status,
  translationKey,
  language,
}: CreateStatusOptionProps): StatusOptionsProps => ({
  value,
  status,
  label: (
    <>
      {translateKey(name, language)}
      {translationKey && ` / ${translateKey(translationKey, language)}`}
      {status !== 'Published' && (
        <span className="text-italic">({language.notPublished})</span>
      )}
    </>
  ),
});

export default createStatusOption;
