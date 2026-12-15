import CustomerServiceLink from '../../components/CustomerServiceLink';
import { useLanguage } from '../../features/language/useLanguage';
import MainPageContainer from '../pageContainer/MainPageContainer';

const FaqPage = () => {
  const { language } = useLanguage();

  return (
    <MainPageContainer heading={language.faq} className="general-page">
      <div className="generel-page-container">
        <section>
          <h2>Orders</h2>
          <div className="section-item-container">
            <div>
              <h3>How can I place an order</h3>
              <p>
                Add the products you want to your shopping bag and proceed to
                checkout. Follow the steps to enter your delivery and payment
                details, then confirm your order.
              </p>
            </div>

            <div>
              <h3>Can I change or cancel my order</h3>
              <p>
                We process orders as quickly as possible, so changes or
                cancellations may not always be possible. Contact customer
                service as soon as possible if you need to make a change.
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2>Payment</h2>
          <div className="section-item-container">
            <div>
              <h3>Which payment methods do you accept</h3>
              <p>
                We accept the payment methods displayed at checkout. Available
                options may vary depending on your location.
              </p>
            </div>
            <div>
              <h3>When will I be charged</h3>
              <p>Your payment is processed when you complete your purchase.</p>
            </div>
          </div>
        </section>
        <section>
          <h2>Delivery</h2>
          <div className="section-item-container">
            <div>
              <h3>How long does delivery take</h3>
              <p>
                Delivery times depend on your location and the shipping method
                selected at checkout. You will receive tracking information when
                your order has been dispatched, where available.
              </p>
            </div>
            <div>
              <h3>Can I track my order</h3>
              <p>
                Yes. When tracking is available, we will send you a tracking
                link once your order has been dispatched.
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2>Returns</h2>
          <div className="section-item-container">
            <div>
              <h3>How do I return an item</h3>
              <p>
                Follow the return instructions provided with your order or
                contact our <CustomerServiceLink /> for assistance.
              </p>
            </div>
            <div>
              <h3>When will I receive my refund</h3>
              <p>
                Once we have received and approved your return, your refund will
                be processed using the original payment method.
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2>Products</h2>
          <div className="section-item-container">
            <div>
              <h3>How do I find the right size</h3>
              <p>
                Check our size guide for measurements and size conversions
                before placing your order.
              </p>
            </div>
            <div>
              <h3>What should I do if an item is out of stock</h3>
              <p>
                If an item or your preferred size is out of stock, you can use
                the "Notify me" option on the product page. Select your desired
                size, enter your email address and click "Notify me". We'll send
                you an email as soon as the item or size is back in stock.
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2>Still need help</h2>
          <p>
            If you cannot find the answer you are looking for, our{' '}
            <CustomerServiceLink /> is happy to help.
          </p>
        </section>
      </div>
    </MainPageContainer>
  );
};

export default FaqPage;
