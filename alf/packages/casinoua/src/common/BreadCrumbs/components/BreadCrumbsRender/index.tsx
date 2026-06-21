import { Box, Link } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';
import { BreadCrumbLink } from '../../types';

import styles from '../../index.module.css';

type BreadCrumbsRenderProps = {
  breadCrumbItems: BreadCrumbLink[];
};

export const BreadCrumbsRender = ({
  breadCrumbItems
}: BreadCrumbsRenderProps) => {
  const breadCrumbs = breadCrumbItems.map(({ label, path }, index) => (
    <Link
      Component={LocalizedLink}
      to={path}
      key={label + path}
      className={styles.linkItem}
      breed={breadCrumbItems.length - 1 !== index ? 'R' : 'B'}
      size="m"
    >
      {label}
    </Link>
  ));

  return <Box className={styles.link}>{breadCrumbs}</Box>;
};
