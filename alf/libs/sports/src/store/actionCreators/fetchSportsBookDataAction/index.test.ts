/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getHash } from '../../../api/getHash';
import { getHeadGroups } from '../../../api/getHeadGroups';
import { getSports } from '../../../api/getSports';
import {
  fetchHeadGroupsResp,
  lang,
  normalizedHeadGroupsBySportId,
  normalizedHeadGroupsResp,
  normalizedSportsResponses,
  serviceIds
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import {
  normalizeHeadGroups,
  normalizeHeadGroupsBySportId,
  normalizeSports
} from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { FETCH_SPORTS_BOOK_DATA } = sportsbookActions;

const params = {
  lang,
  serviceId: 0,
  startDate: '',
  endDate: '',
  tzDiff: 0,
  date: '',
  timeRange: ''
};

jest.mock('../../../api/getHash', () => ({
  getHash: jest
    .fn()
    .mockReturnValueOnce(require('../../../mocks').fetchHashResponses[0])
    .mockReturnValueOnce(require('../../../mocks').fetchHashResponses[1])
}));

jest.mock('../../../api/getHeadGroups', () => ({
  getHeadGroups: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchHeadGroupsResp)
}));

jest.mock('../../../api/getSports', () => ({
  getSports: jest
    .fn()
    .mockReturnValueOnce(require('../../../mocks').fetchSportsResp1)
    .mockReturnValueOnce(require('../../../mocks').fetchSportsResp2)
}));

jest.mock('../../normalizers', () => ({
  normalizeSports: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedSportsResponses),
  normalizeHeadGroups: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedHeadGroupsResp),
  normalizeHeadGroupsBySportId: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedHeadGroupsBySportId)
}));

describe('FETCH_SPORTS_BOOK_DATA', () => {
  it('should call get hash api', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(getHash).toHaveBeenCalledWith(1);
    expect(getHash).toHaveBeenCalledWith(0);
  });

  it('should call getSports api', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(getSports).toHaveBeenNthCalledWith(1, {
      lang,
      serviceId: 1,
      date: '',
      endDate: '',
      timeRange: undefined,
      tzDiff: 0,
      startDate: ''
    });
    expect(getSports).toHaveBeenNthCalledWith(2, {
      lang,
      serviceId: 0,
      date: '',
      endDate: '',
      timeRange: undefined,
      tzDiff: 0,
      startDate: ''
    });
  });

  it('should call getHeadGroups api', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(getHeadGroups).toHaveBeenCalledWith({ serviceIds, lang });
  });

  it('should normalizeSports', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(normalizeSports).toHaveBeenCalled();
    expect(normalizeSports).toHaveReturnedWith(normalizedSportsResponses);
  });

  it('should normalize head groups', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(normalizeHeadGroups).toHaveBeenCalledWith(fetchHeadGroupsResp);
    expect(normalizeHeadGroups).toHaveReturnedWith(normalizedHeadGroupsResp);
  });

  it('should normalize head groups by sport id', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(normalizeHeadGroupsBySportId).toHaveReturnedWith(
      normalizedHeadGroupsBySportId
    );
  });

  it('should update state', async () => {
    await act(() => FETCH_SPORTS_BOOK_DATA(params));

    expect(useSportsbookStore.setState).toHaveBeenCalled();
  });
});
