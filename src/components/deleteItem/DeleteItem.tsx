import { useLanguage } from '../../features/language/useLanguage';
import Button from '../Button';
import Footer from '../footer/Footer';
import Popup from '../popup/Popup';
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
    <Popup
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

          <Footer>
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
          </Footer>
        </section>
      )}
    </Popup>
  );
};

export default DeleteItem;
