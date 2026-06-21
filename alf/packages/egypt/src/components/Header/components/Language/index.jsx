import { Language as CoreLanguage } from '@namespace/layout';

import styles from './index.module.css';

const Language = ({ id }) => {
  return (
    <CoreLanguage
      id={id}
      isHeader={true}
      isFooter={false}
      classNames={{
        wrapper: styles.wrapper,
        triggerContentTitle: styles.triggerContentTitle,
        triggerContent: styles.triggerContent,
        arrowColor: styles.arrowColor,
        contentTitle: styles.contentTitle,
        contentClassName: styles.contentClassName,
        customSelectContentStyle: styles.customSelectContentStyle
      }}
      isCustomLanguageSelect={true}
    />
  );
};

export default Language;
