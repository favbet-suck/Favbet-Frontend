import { FC, HTMLAttributes, ReactNode } from 'react';

interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode;
  className?: string;
}

export const TableHeader: FC<TableHeaderProps> = ({
  children,
  className = '',
  ...props
}) => (
  <thead className={className} {...props}>
    {children}
  </thead>
);
