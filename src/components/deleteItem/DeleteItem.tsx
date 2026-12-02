import { useLanguage } from '../../features/language/useLanguage';
import Button from '../Button';
import PopupNew from '../popup/PopupNew';
import './_delete-item.scss';

interface DeleteItemProps {
  ariaLabel: string;
  isLoading: boolean;
  itemName: string;
  onDeleteItem: () => void;
}

const DeleteItem = ({
  onDeleteItem,
  itemName,
  ariaLabel,
  isLoading,
}: DeleteItemProps) => {
  const { language } = useLanguage();

  return (
    <PopupNew
      placement="left-start"
      iconName="trash"
      triggerBtnClassName="danger"
      ariaLabel={ariaLabel}
    >
      {({ close }) => (
        <section className="delete-item">
          <p>
            {language.sureToDelete} {itemName}?
          </p>

          <footer className="footer">
            <Button variant="secondary" onClick={close}>
              {language.cancel}
            </Button>

            <Button
              showBtnLoader={isLoading}
              variant="danger"
              onClick={() => {
                close();
                onDeleteItem();
              }}
            >
              {language.delete}
            </Button>
          </footer>
        </section>
      )}
    </PopupNew>
  );
};

export default DeleteItem;
