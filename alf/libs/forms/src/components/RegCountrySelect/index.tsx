import { useMemo } from 'react';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import { Flag } from '@namespace/icons2';
import SelectField from '../../common/SelectField';
import SELECT_TYPES from '../../constants/selectTypes';

import styles from './index.module.css';

type RegCountrySelectProps = {
  name: string;
  formProps: {
    disableCountrySelect?: boolean;
  };
  [key: string]: unknown;
};

const RegCountrySelect = ({
  name,
  formProps = {},
  ...props
}: RegCountrySelectProps) => {
  const { disableCountrySelect = false } = formProps;
  const registrationCountries = useReferenceStore('registrationCountries');

  const countriesOptions = useMemo(
    () =>
      registrationCountries.map(({ countryName, iso1Code }) => ({
        iconElement: (
          <Flag
            data-role="reg-country-select-flag"
            name={countryName}
            iso={iso1Code}
            className={styles.flag}
          />
        ),
        name: countryName,
        value: iso1Code
      })),
    [registrationCountries]
  );

  return (
    <SelectField
      name={name}
      options={countriesOptions}
      selectType={SELECT_TYPES.SEARCH_SELECT}
      arrowSize="xs"
      contentSize="s"
      hasSearch={true}
      {...props}
      disabled={disableCountrySelect}
      data-role="reg-country-select"
    />
  );
};

export default RegCountrySelect;
