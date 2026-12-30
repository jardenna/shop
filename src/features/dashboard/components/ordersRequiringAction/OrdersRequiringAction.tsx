import { Link } from 'react-router';
import Card from '../../../../components/cards/Card';
import Chip from '../../../../components/chips/Chip';
import IconContent from '../../../../components/IconContent';
import { useLanguage } from '../../../language/useLanguage';

const OrdersRequiringAction = () => {
  const { language } = useLanguage();
  return (
    <Card>
      <h2>{language.ordersRequiringActionTitle}</h2>
      <p>Klik på en ordre for at åbne detaljer</p>

      <div>
        <h3>
          Betalt – ikke behandlet <Chip chipText="3" variant="danger" />
        </h3>
        <div>
          <div>
            <p>Ordre #10496 Ikke behandlet</p>
            <p>Afgivet 19. dec. 2026 kl. 10:14 af Sofie Nørgaard</p>
          </div>
          <Link to="/">
            <IconContent iconName="chevronRight" ariaLabel="go to" />
          </Link>
        </div>
        <div>card 2</div>
      </div>
      <div>
        <h3>Klar til afsendelse </h3>
        <div>
          card 1 <Chip chipText="5 overskredet" variant="danger" />
        </div>
        <div>
          card 2 <Chip chipText="3 nærmer sig" variant="warning" />
        </div>
      </div>
    </Card>
  );
};

export default OrdersRequiringAction;
