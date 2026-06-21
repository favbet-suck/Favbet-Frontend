import { FORM_FACTORS_MAP } from '../../constants';
import { FormFactor } from '../../types';
import { getScreenType } from './index';

describe('@device/utils/getScreenType', () => {
  it('should return MOBILE when width is less than 480', () => {
    (window as Window as { innerWidth: number }).innerWidth = 479;
    const result: FormFactor = getScreenType();
    expect(result).toBe(FORM_FACTORS_MAP.MOBILE);
  });

  it('should return TABLET when width is between 480 and 1023', () => {
    (window as Window as { innerWidth: number }).innerWidth = 800;
    const result: FormFactor = getScreenType();
    expect(result).toBe(FORM_FACTORS_MAP.TABLET);
  });

  it('should return DESKTOP when width is 1024 or more', () => {
    (window as Window as { innerWidth: number }).innerWidth = 1024;
    const result: FormFactor = getScreenType();
    expect(result).toBe(FORM_FACTORS_MAP.DESKTOP);
  });
});
