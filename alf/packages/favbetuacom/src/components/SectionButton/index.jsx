import { Icon } from '@namespace/icons2';
import { SectionButton as BaseSectionButton } from '@namespace/sports';

import styles from './index.module.css';

export const SectionButton = (props) => {
  return (
    <BaseSectionButton
      {...props}
      classNames={{
        buttonContainerClassName: styles.buttonContainer,
        eventsCountClassName: styles.eventsCount,
        sportNameClassName: styles.sportName,
        sportTextClassName: styles.sportText
      }}
      showSecondPart={false}
      firstPartIcon={
        <Icon
          name="icons/nav-menu/live"
          color="btn_crossection_txt_color_1"
          size="m"
        />
      }
      eventsCountIcon="icons/general/nav/next-nav"
    />
  );
};
