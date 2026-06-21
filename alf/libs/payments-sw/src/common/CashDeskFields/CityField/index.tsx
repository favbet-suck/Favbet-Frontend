import { FC, useEffect, useState } from 'react';
import { SelectField } from '@namespace/forms';
import { getCities } from '../../../api/getCities';
import { CityItem } from '../../../types/common';

type CityOption = { value: string; name: string };

interface CityFieldProps {
  name: string;
  rules?: unknown;
  error?: string;
  label?: string;
  placeholder?: string;
  walletHash: string;
  cashdesk: number;
  language: string;
  setValue: (value: string) => void;
}

export const CityField: FC<CityFieldProps> = ({
  walletHash,
  cashdesk,
  language,
  setValue,
  ...rest
}) => {
  const [cities, setCities] = useState<CityOption[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  const loadCities = () => {
    setIsFetching(true);
    getCities({
      walletHash,
      cashdesk,
      language
    }).then((data: CityItem[]) => {
      if (data.length > 0) {
        const cityList = data.map(({ id, name }) => ({
          value: String(id),
          name
        }));
        setCities(cityList);
        setValue(cityList[0].value);
      }
      setIsFetching(false);
    });
  };

  useEffect(() => {
    if (!cities.length && !isFetching) {
      loadCities();
    }
  }, []);

  return <SelectField options={cities} {...rest} />;
};
