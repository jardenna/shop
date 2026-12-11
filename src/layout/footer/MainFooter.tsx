import IconContent from '../../components/IconContent';

import Icon from '../../components/icons/Icon';
import { useLanguage } from '../../features/language/useLanguage';
import { contactInformationList } from '../../shared/shopInfoConstants';
import LayoutElement from '../LayoutElement';
import {
  footerAccountNav,
  footerCompanyNav,
  footerServiceNav,
  footerShopNav,
} from '../nav/navLists';
import './_main-footer.scss';
import FooterNav from './FooterNav';

const MainFooter = () => {
  const { language } = useLanguage();

  return (
    <LayoutElement
      ariaLabel={language.main}
      as="footer"
      className="main-footer"
    >
      <div className="container">
        <article className="footer-container">
          <section className="footer-shop-info">
            <Icon
              iconName="logo"
              title="Fashion Fusion Logo"
              ariaHidden={false}
              desc="Logo"
            />
            <div className="contact-info">
              {contactInformationList.map((info) => (
                <div key={info}>{info}</div>
              ))}
            </div>
            <div className="footer-social-container">
              <IconContent iconName="facebook" ariaLabel="Facbook" />
              <IconContent iconName="instagram" ariaLabel="Instagram" />
              <IconContent iconName="tiktok" ariaLabel="Tiktok" />
            </div>
          </section>
          <section className="footer-nav-container">
            <FooterNav navList={footerCompanyNav} heading={language.company} />
            <FooterNav
              navList={footerServiceNav}
              heading={language.customerService}
            />
            <FooterNav navList={footerShopNav} heading={language.shop} />
            <FooterNav navList={footerAccountNav} heading={language.account} />
          </section>
        </article>
      </div>
    </LayoutElement>
  );
};
export default MainFooter;
