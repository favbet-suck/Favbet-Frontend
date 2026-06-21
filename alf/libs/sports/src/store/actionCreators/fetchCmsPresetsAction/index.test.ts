/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { pick } from 'ramda';
import { getCmsPresets } from '../../../api/getCmsPresets';
import {
  fetchCmsPresetsResp,
  lineKey,
  normalizedPresetsResp,
  statePresets
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { normalizePresets } from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { FETCH_CMS_PRESETS } = sportsbookActions;

jest.mock('../../../api/getCmsPresets', () => ({
  getCmsPresets: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchCmsPresetsResp)
}));

jest.mock('../../normalizers', () => ({
  normalizePresets: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedPresetsResp)
}));

describe('FETCH_CMS_PRESETS', () => {
  it('should call api', async () => {
    await act(() => FETCH_CMS_PRESETS({ lineKey }));

    expect(getCmsPresets).toHaveBeenCalled();
  });

  it('should call normalizers', async () => {
    await act(() => FETCH_CMS_PRESETS({ lineKey }));

    expect(normalizePresets).toHaveBeenCalledWith(fetchCmsPresetsResp);
    expect(normalizePresets).toHaveReturnedWith(normalizedPresetsResp);
  });

  it('should update state', async () => {
    await act(() => FETCH_CMS_PRESETS({ lineKey }));
    const store = useSportsbookStore.getState();

    expect(pick(['topEvents', 'topEventsDataState'], store)).toStrictEqual(
      statePresets
    );
  });
});
