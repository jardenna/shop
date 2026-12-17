import { useLanguage } from '../../features/language/useLanguage';
import VisuallyHidden from '../VisuallyHidden';

export interface ShoeSizeRow {
  eu: string;
  footLength: string;
  uk: string;
  us: string;
}

interface ShoeSizeTableProps {
  rows: ShoeSizeRow[];
  title: string;
}

const ShoeSizeTable = ({ title, rows }: ShoeSizeTableProps) => {
  const { language } = useLanguage();

  return (
    <section className="shoe-size-guide">
      <h3 className="shoe-size-guide-title">{title}</h3>

      <table className="size-guide-table">
        <VisuallyHidden as="caption">{`${title} - ${language.footMeasurements}`}</VisuallyHidden>

        <thead>
          <tr>
            <th scope="col">EU</th>
            <th scope="col">UK</th>
            <th scope="col">US</th>
            <th scope="col">{language.footLength}</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.eu}>
              <td>{row.eu}</td>
              <td>{row.uk}</td>
              <td>{row.us}</td>
              <td>{row.footLength}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default ShoeSizeTable;
