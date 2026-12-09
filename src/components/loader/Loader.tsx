import './_loader.scss';

interface LoaderProps {
  className?: string;
}

const Loader = ({ className = 'loader' }: LoaderProps) => (
  <span className={className} />
);

export default Loader;
