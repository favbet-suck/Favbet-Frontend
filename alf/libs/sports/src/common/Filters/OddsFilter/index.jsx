import { useEffect, useMemo } from 'react';
import { Select } from '@alf/uikit';
import { betslipActions, useBetslipStore } from '@namespace/betslip/src/store';
import { useDeviceStore } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

const { SET_ODDS_TYPE } = betslipActions;

const OddsFilter = ({ className = '', icon, oddFormats }) => {
  const { t, language } = useI18n();
  const { oddsType, selectedOddsType } = useBetslipStore([
    'oddsType',
    'selectedOddsType'
  ]);
  const localOddsFormat = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.ODDS_FORMAT,
    oddFormats[0]
  );
  const { isDesktop, isDesktopDevice } = useDeviceStore();

  useEffect(() => {
    SET_ODDS_TYPE({
      oddsType: selectedOddsType || localOddsFormat,
      isSettingStatus: false
    });
  }, []);

  const actualConvertIndex = oddFormats.findIndex((i) => i === oddsType);
  const translatedList = useMemo(() => {
    return oddFormats.map((item) => ({
      value: item,
      title: t(`sportsbook.converting.${item}`)
    }));
  }, [oddFormats, t, language]);

  const handleChange = ({ value }) => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.ODDS_FORMAT, value);
    SET_ODDS_TYPE({ oddsType: value });
  };

  return oddFormats.length > 1 ? (
    <Select
      value={translatedList[actualConvertIndex]?.value}
      options={translatedList}
      onChange={handleChange}
      className={className}
      icon={icon}
      isDesktop={isDesktop || isDesktopDevice}
    />
  ) : null;
};

export default OddsFilter;
