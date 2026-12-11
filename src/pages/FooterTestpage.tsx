import { useIntersectionObserver } from '../components/footer/useIntersectionObserver';

const FooterTestPage = () => {
  const { isIntersecting } = useIntersectionObserver({
    selector: '.main-footer',
  });

  return (
    <main>
      <section style={{ minHeight: '150vh', padding: '2rem' }}>
        <p>Footer visible: {isIntersecting ? 'Yes' : 'No'}</p>
      </section>

      <footer
        style={{
          minHeight: '300px',
          padding: '2rem',
          background: '#eee',
        }}
      >
        <h2>Test footer</h2>
        <p>Footer content</p>
      </footer>
    </main>
  );
};

export default FooterTestPage;
