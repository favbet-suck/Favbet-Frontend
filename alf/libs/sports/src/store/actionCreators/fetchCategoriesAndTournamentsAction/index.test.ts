/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { pick } from 'ramda';
import { getCategories } from '../../../api/getCategories';
import { getTournaments } from '../../../api/getTournaments';
import {
  lang,
  normalizedCategoriesResp,
  normalizedTournamentsResponses,
  serviceIds,
  sportId,
  storeCategoriesAndTournaments
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import {
  categoriesIdsByServiceId,
  normalizeCategories,
  normalizeTournaments
} from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { FETCH_CATEGORIES_AND_TOURNAMENTS } = sportsbookActions;

jest.mock('../../../api/getCategories', () => ({
  getCategories: jest
    .fn()
    .mockReturnValueOnce(require('../../../mocks').fetchCategoriesResp1)
    .mockReturnValueOnce(require('../../../mocks').fetchCategoriesResp2)
}));

jest.mock('../../../api/getTournaments', () => ({
  getTournaments: jest
    .fn()
    .mockReturnValueOnce(require('../../../mocks').fetchTournamentsResp1)
    .mockReturnValueOnce(require('../../../mocks').fetchTournamentsResp2)
}));

jest.mock('../../normalizers', () => ({
  normalizeCategories: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedCategoriesResp),
  normalizeTournaments: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedTournamentsResponses),
  tournamentsIdsByServiceId: jest
    .fn()
    .mockReturnValue(require('../../../mocks').tournamentsIdsByServiceId),
  categoriesIdsByServiceId: jest
    .fn()
    .mockReturnValue(
      require('../../../mocks').storeCategoriesAndTournaments
        .categoriesIdsBySportId[1]
    )
}));

describe('FETCH_CATEGORIES_AND_TOURNAMENTS', () => {
  it('should fetch categories', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));

    expect(getCategories).toHaveBeenCalledWith({
      serviceId: 1,
      lang,
      sportIds: [sportId]
    });
    expect(getCategories).toHaveBeenCalledWith({
      serviceId: 0,
      lang,
      sportIds: [sportId]
    });
  });

  it('should normalize categories response', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));

    expect(normalizeCategories).toHaveBeenCalled();
    expect(normalizeCategories).toHaveReturnedWith(normalizedCategoriesResp);
  });

  it('should fetch tournaments', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));

    expect(getTournaments).toHaveBeenCalledWith({
      serviceId: 1,
      lang,
      sportId
    });
    expect(getTournaments).toHaveBeenCalledWith({
      serviceId: 0,
      lang,
      sportId
    });
  });

  it('should normalize tournaments response', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));

    expect(normalizeTournaments).toHaveBeenCalled();
    expect(normalizeTournaments).toHaveReturnedWith(
      normalizedTournamentsResponses
    );
  });

  it('should normalize categories by service id', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));

    expect(categoriesIdsByServiceId).toHaveBeenCalledWith(
      normalizedCategoriesResp,
      serviceIds
    );
  });

  it('update state', async () => {
    await act(() => FETCH_CATEGORIES_AND_TOURNAMENTS({ lang, sportId }));
    const store = useSportsbookStore.getState();

    expect(
      pick(
        [
          'isTournamentCategoryReady',
          'categories',
          'categoriesIdsBySportId',
          'categoriesBySportId',
          'categoriesAndTournamentsDataState',
          'tournaments'
        ],
        store
      )
    ).toStrictEqual(storeCategoriesAndTournaments);
  });

  it('should not fetch categories if already fetched for provided sport and lang', async () => {
    useSportsbookStore.setState({
      categoriesBySportId: {
        [sportId]: {
          normalizedCategories: normalizedCategoriesResp,
          lang
        }
      }
    });

    await act(() =>
      FETCH_CATEGORIES_AND_TOURNAMENTS({
        lang,
        sportId
      })
    );

    expect(getCategories).not.toHaveBeenCalled();
  });

  it('should not fetch tournaments if already fetched for provided sport and lang', async () => {
    useSportsbookStore.setState({
      categoriesBySportId: {
        [sportId]: {
          normalizedCategories: normalizedCategoriesResp,
          lang
        }
      }
    });

    await act(() =>
      FETCH_CATEGORIES_AND_TOURNAMENTS({
        lang,
        sportId
      })
    );

    expect(getTournaments).not.toHaveBeenCalled();
  });
});
