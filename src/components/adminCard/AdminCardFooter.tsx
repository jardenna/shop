import { useLocation } from 'react-router';
import { useLanguage } from '../../features/language/useLanguage';
import LinkButton from '../LinkButton';
import DeleteModal from '../Modal/DeleteModal';
import TriggerModalButton from '../Modal/TriggerModalButton';
import Footer from '../footer/Footer';

interface AdminCardFooterProps {
  id: string;
  isLoading: boolean;
  linkTo: string;
  modalHeaderText: string;
  name: string;
  deleteBtnDisabled?: boolean;
  hideDeleteBtn?: boolean;
  onDelete: () => void;
}

const AdminCardFooter = ({
  id,
  name,
  isLoading,
  modalHeaderText,
  linkTo,
  onDelete,
  hideDeleteBtn,
  deleteBtnDisabled,
}: AdminCardFooterProps) => {
  const { language } = useLanguage();
  const location = useLocation();

  const returnTo =
    location.state?.returnTo ?? `${location.pathname}${location.search}`;

  return (
    <Footer className="admin-card-footer">
      {!hideDeleteBtn && (
        <>
          <TriggerModalButton
            ariaControls="delete-product"
            modalId="delete-product"
            variant="danger"
            disabled={deleteBtnDisabled}
          >
            {language.delete}
          </TriggerModalButton>
          <DeleteModal
            isLoading={isLoading}
            modalId="delete-product"
            headerText={modalHeaderText}
            ariaControls="ariaControls"
            onDelete={onDelete}
            modalMessage={name}
            itemId={id}
          />
        </>
      )}

      <LinkButton
        linkTo={linkTo}
        state={{ returnTo }}
        linkText={language.update}
        variant="primary"
      />
    </Footer>
  );
};

export default AdminCardFooter;
