import { type ReactElement, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { Box, Select, SELECT_TYPE } from '@alf/uikit';
import {
  SelectContentSize,
  SelectOnChangeDataType
} from '@alf/uikit/src/components/Select/types';
import { useI18n } from '@namespace/i18n';
import { COLOR_SCHEME } from '@namespace/themes';
import {
  coefTypeActions,
  useCoefTypeStore
} from '@namespace/user/src/storeCoefType';
import { useUserSettings } from '../../hooks/useUserSettings';

import styles from './index.module.css';

const { SET_COEF_TYPE } = coefTypeActions;

type CoefTypeSwitcherProps = {
  switcherClassName?: string;
  contentSize?: SelectContentSize;
  selectSize?: SelectContentSize;
  arrowSize?: SelectContentSize;
  additionalContentStyles?: string;
  customTriggerClassNames?: {
    className?: string;
  };
};

export const CoefTypeSwitcher = ({
  switcherClassName = '',
  contentSize,
  selectSize = 'xs',
  arrowSize,
  additionalContentStyles,
  customTriggerClassNames
}: CoefTypeSwitcherProps): ReactElement => {
  const { className: customTriggerClassName = '' } =
    customTriggerClassNames || {};
  const { t } = useI18n();
  const coefType = useCoefTypeStore('coefType');
  const { availableCoefType = [] } = useUserSettings();

  const options = useMemo(
    () =>
      availableCoefType.map((item) => ({
        value: item,
        title: t(`web.settings.coefficients.type.${item}`)
      })),
    [availableCoefType, t]
  );

  const setCoefType = useCallback(({ value }: SelectOnChangeDataType) => {
    SET_COEF_TYPE(String(value));
  }, []);

  return (
    <Box align="center" className={`${switcherClassName} ${styles.switcher}`}>
      <Select
        data-role="coef-type-switcher"
        options={options}
        onChange={setCoefType}
        value={coefType}
        isDesktop={true}
        size={selectSize}
        contentSize={contentSize}
        arrowSize={arrowSize}
        additionSelectTitleStyle={styles.margin}
        additionSelectStyles={{
          triggerContentClass: clsx(
            styles.triggerContent,
            customTriggerClassName
          ),
          triggerContentTitleClass: styles.triggerContentTitle
        }}
        additionSelectOptionStyle={{ item: styles.item }}
        additionalPopoverStyle={clsx(styles.width, additionalContentStyles)}
        selectType={SELECT_TYPE.ADDITIONAL}
        intentType={COLOR_SCHEME.SECONDARY}
      />
    </Box>
  );
};
