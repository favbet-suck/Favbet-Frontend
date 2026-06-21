import { ReactNode } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from '../../index.module.css';

type DataRoles = {
  titleDataRole?: string;
  infoDataRole?: string;
  wrapperDataRole?: string;
};

type CellProps = {
  header: ReactNode;
  data: ReactNode;
  icon?: ReactNode;
  dataRoles?: DataRoles;
  className?: string;
};

export const Cell = ({
  header,
  data,
  icon,
  dataRoles = {},
  className = ''
}: CellProps) => {
  const { titleDataRole, infoDataRole, wrapperDataRole } = dataRoles;

  return (
    <Box
      data-role={wrapperDataRole}
      direction="column"
      className={clsx(styles.detailsItem, className)}
    >
      <AText data-role={titleDataRole} size="s" color="po_txt_color_3">
        {header}
      </AText>
      <Box align="center" gap="xs">
        <AText
          data-role={infoDataRole}
          size="l"
          color="po_txt_color_1"
          className={styles.detailsData}
        >
          {data}
        </AText>
        {icon}
      </Box>
    </Box>
  );
};
