import { useState } from 'react';
import { identity } from 'lodash-es';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useLinkedField } from './useLinkedField';

import styles from './index.module.css';

type Action = {
  actionType: 'close' | 'delete' | 'edit' | string;
  cb?: (config: ReturnType<typeof useLinkedField>) => void;
  padding?: string;
};

type TokenSettingsProps = {
  actions?: Action[];
  linkedField?: {
    enableWatchingLinkedField?: boolean;
    fieldName?: string;
  };
  isOpen?: boolean;
  setIsOpen?: (value: boolean) => void;
  settingsConfig?: {
    icon?: string;
    size?: 's' | 'm' | 'l' | 'xl';
    paddings?: string;
    color?: string;
    customCb?: () => void;
  };
};

const TokenSettings = ({
  actions = [],
  linkedField,
  isOpen = false,
  setIsOpen,
  settingsConfig: {
    icon = 'icons/general/state/settings',
    size = 'm',
    paddings = 's xs',
    color = 'accent_color_2',
    customCb = identity
  } = {}
}: TokenSettingsProps) => {
  const [isActive, setIsActive] = useState(isOpen);

  const toggleSettings = () => {
    if (setIsOpen) {
      setIsOpen(!isOpen);
    } else {
      setIsActive(!isActive);
    }
    customCb();
  };

  const isTokenSettingsOpen = setIsOpen ? isOpen : isActive;

  const linkedFieldConfig = useLinkedField(linkedField);

  return (
    <Box align="start">
      {isTokenSettingsOpen ? (
        actions.map(({ actionType, cb, padding = 's' }) => {
          const closeCb = () => {
            if (cb) {
              cb(linkedFieldConfig);
            }
            toggleSettings();
          };
          const callback = actionType === 'close' ? closeCb : cb;
          const handleClick = () => {
            if (callback) {
              callback(linkedFieldConfig);
            }
          };
          return (
            <Box key={`${actionType}-action`} padding={padding}>
              <Icon
                className={styles.icon}
                name={`icons/general/action/${actionType}`}
                size="l"
                color={color}
                onClick={handleClick}
              />
            </Box>
          );
        })
      ) : (
        <Box padding={paddings}>
          <Icon
            className={styles.icon}
            name={icon}
            size={size}
            color={color}
            onClick={toggleSettings}
          />
        </Box>
      )}
    </Box>
  );
};

export default TokenSettings;
