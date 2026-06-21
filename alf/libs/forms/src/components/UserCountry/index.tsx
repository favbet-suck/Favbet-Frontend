import { useEffect, useState } from 'react';
import { AText, Box, Input, Label } from '@alf/uikit';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import type { FlagCountryISO } from '@namespace/flags-icons/types';
import { getCountryById } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type UserCountryProps = {
  name?: string;
  classNames?: {
    className?: string;
    labelClassName?: string;
  };
  label?: string;
  disabled?: boolean;
};

const UserCountry = ({
  name = '',
  classNames = {},
  label,
  disabled
}: UserCountryProps) => {
  const { className = '', labelClassName = '' } = classNames;
  const countryId: FlagCountryISO = useUserStore('countryId');
  const { t } = useI18n();
  const countries = useReferenceStore('countries');
  const [userCountry, setUserCountry] = useState<string>('');

  useEffect(() => {
    if (countries?.length) {
      const country = getCountryById(countries, countryId);
      const countryName: string = country?.countryName || '';
      setUserCountry(countryName);
    }
  }, [countries, countryId]);

  return (
    <Box className={`${styles.wrapper} ${className}`} direction="column">
      {label && (
        <Label
          data-role="user-country-lable"
          htmlFor={name}
          className={`${styles.label} ${labelClassName}`}
        >
          <AText size="m" color="input_label_txt">
            {t(label)}
          </AText>
        </Label>
      )}
      <Input
        name={name}
        id={name}
        disabled={disabled}
        label={label ? t(label) : undefined}
        value={userCountry}
        className={styles.input}
        data-role="user-country-input"
      />
      <Flag className={styles.icon} size="s" iso={countryId} />
    </Box>
  );
};

export default UserCountry;
