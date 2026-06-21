import clsx from 'clsx';
import { Language as CoreLanguage } from '@namespace/layout';

import styles from './index.module.css';

const Language = ({
  id,
  classNames = {},
  hasDesktopSelect = false,
  isOpenExternal
}) => {
  const {
    customWrapperClassName = '',
    customContentClassName = '',
    customContainerClassName = '',
    customTriggerClassName = ''
  } = classNames;

  return (
    <CoreLanguage
      id={id}
      isHeader={true}
      isFooter={false}
      classNames={{
        wrapper: clsx(styles.wrapper, customWrapperClassName),
        triggerClass: customTriggerClassName,
        triggerContentTitle: styles.triggerContentTitle,
        triggerContent: styles.triggerContent,
        arrowColor: styles.arrowColor,
        contentTitle: styles.contentTitle,
        contentClassName: clsx(styles.contentClassName, customContentClassName),
        customSelectContentStyle: styles.customSelectContentStyle,
        containerClass: customContainerClassName
      }}
      isCustomLanguageSelect={true}
      isOpenExternal={isOpenExternal}
      hasDesktopSelect={hasDesktopSelect}
    />
  );
};

export default Language;
