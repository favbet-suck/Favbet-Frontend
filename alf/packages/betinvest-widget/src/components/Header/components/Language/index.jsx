import { Language as CoreLanguage } from '@namespace/layout';

import styles from './index.module.css';

const Language = ({ id }) => (
  <CoreLanguage
    id={id}
    isHeader={true}
    hasAdditionalHeaderColor={true}
    isFooter={false}
    classNames={{
      textClassName: styles.textClassName,
      dropdownClassName: styles.dropdownClassName,
      optionsItem: styles.optionsItemClassName,
      optionsItemActive: styles.optionsItemActiveClassName
    }}
  />
);

export default Language;
