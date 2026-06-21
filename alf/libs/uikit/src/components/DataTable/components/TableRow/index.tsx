import { FC, HTMLAttributes, ReactNode } from 'react';
import { DataSplitType } from '../../index';

interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  children: ReactNode;
  className?: string;
  'data-role'?: string;
  dataSplit?: DataSplitType;
}

export const TableRow: FC<TableRowProps> = ({
  children,
  className = '',
  'data-role': dataRole,
  dataSplit,
  ...props
}) => (
  <tr
    data-role={dataRole}
    data-split={dataSplit}
    className={className}
    {...props}
  >
    {children}
  </tr>
);
