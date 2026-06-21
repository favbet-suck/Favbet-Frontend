import { FC, HTMLAttributes, ReactNode } from 'react';

interface TableCellProps extends HTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
  className?: string;
  scope?: 'col' | 'colgroup' | 'row' | 'rowgroup';
  'data-role'?: string;
}

export const TableCell: FC<TableCellProps> = ({
  children,
  className = '',
  scope,
  'data-role': dataRole,
  ...props
}) => {
  if (scope) {
    return (
      <th className={className} scope={scope} {...props}>
        {children}
      </th>
    );
  }
  return (
    <td data-role={dataRole} className={className} {...props}>
      {children}
    </td>
  );
};
