import { type ReactNode } from 'react';
import VisuallyHidden from '../VisuallyHidden';

interface SizeGuideContainerProps {
  caption: string;
  children: ReactNode;
  headerCellList: string[];
  heading: string;
  info: string;
}

const SizeGuideContainer = ({
  heading,
  headerCellList,
  info,
  children,
  caption,
}: SizeGuideContainerProps) => (
  <section>
    <h2>{heading}</h2>
    <p>{info}</p>
    <table className="size-guide-table">
      <VisuallyHidden as="caption">{caption}</VisuallyHidden>
      <thead>
        <tr>
          {headerCellList.map((headerCell) => (
            <th scope="col" key={headerCell}>
              {headerCell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </section>
);

export default SizeGuideContainer;
