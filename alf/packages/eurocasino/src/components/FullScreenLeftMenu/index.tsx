import { memo } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import LanguageSelect from '@namespace/layout/src/common/Language/LanguageSelect';
import { MenuItem } from './MenuItem';
import { LeftMenuItemType } from './types';

import styles from './index.module.css';

const FullScreenLeftMenu = () => {
  const { fullScreenLeftMenu } = useOtherSettings();
  const { leftMenuItems, isShowLanguageSelect } = fullScreenLeftMenu;

  return (
    <Box>
      <Box className={styles.layout} />
      <Box direction="column" justify="between" className={styles.wrapper}>
        <Box direction="column" gap="s" className={styles.menuWrapper}>
          {leftMenuItems.map((item: LeftMenuItemType) => (
            <MenuItem key={`menu-item-${item.title}`} {...item} />
          ))}
        </Box>
        {isShowLanguageSelect && (
          <LanguageSelect
            classNames={{
              containerClass: styles.languageContainer,
              triggerContentClass: styles.languageSelect,
              contentClassName: styles.languageSelectContent,
              customSelectContentStyle: styles.languageSelectContentStyle,
              additionSelectOptionStyleActiveClass:
                styles.languageSelectOptionActive,
              additionSelectOptionStyleClass: styles.languageSelectOption
            }}
            id="left-menu-language-select"
            title=""
            arrowSize="s"
            iconDropDownName="icons/general/action/down"
          />
        )}
      </Box>
    </Box>
  );
};

export default memo(FullScreenLeftMenu);
