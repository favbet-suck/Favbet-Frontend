import { act } from '@testing-library/react';
import { pick } from 'ramda';
import { getTopEventPresets } from '../../../api/getTopEventPresets';
import { sportsbookActions } from '../../actions';
import { useSportsbookStore } from '../../store';
import type { ServiceId } from '../../types';

const { FETCH_TOP_EVENT_PRESETS } = sportsbookActions;

const params = {
  lang: 'en',
  serviceId: 0 as ServiceId,
  tzDiff: 0
};

jest.mock('../../reducers/sports', () => ({
  setState: jest.fn()
}));

jest.mock('../../../api/getTopEventPresets', () => ({
  getTopEventPresets: jest.fn().mockReturnValue([])
}));

describe('FETCH_TOP_EVENT_PRESETS', () => {
  it('should call get top event presets api', async () => {
    await act(() => FETCH_TOP_EVENT_PRESETS(params));

    expect(getTopEventPresets).toHaveBeenCalled();
  });

  it('should update state after fetching', async () => {
    await act(() => FETCH_TOP_EVENT_PRESETS(params));
    const store = useSportsbookStore.getState();
    const actual = pick(['topEvents', 'topEventsDataState'], store);
    const expected = {
      topEvents: undefined,
      topEventsDataState: {
        isLoaded: true
      }
    };

    expect(actual).toStrictEqual(expected);
  });
});
