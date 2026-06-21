import { BaseCommonTopEventsMenu } from '@namespace/sports';

import styles from './index.module.css';

export const CommonTopEventsMenu = (props) => {
  return (
    <BaseCommonTopEventsMenu
      classNames={{
        eventsWrapperClass: styles.eventsWrapper
      }}
      itemClassNames={{
        iconClass: styles.icon,
        eventClass: styles.event,
        titleClass: styles.title,
        iconImageClass: styles.iconImage
      }}
      {...props}
    />
  );
};
