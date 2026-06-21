import { getPageComponentTypes } from '../getPageComponentTypes';
import { getPageConfigWrapperTypes } from './index';

jest.mock('../getPageComponentTypes');
jest.mock('../../constants', () => ({
  WRAPPER_TYPES_MAP: {
    contextA: ['type1', 'type2'],
    contextB: ['type3'],
    contextC: ['type4']
  }
}));

describe('getPageConfigWrapperTypes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return contexts that have intersection with page component types', () => {
    getPageComponentTypes.mockReturnValue(['type1', 'type3']);

    const result = getPageConfigWrapperTypes({});

    expect(result).toEqual(['contextA', 'contextB']);
  });

  it('should return empty array if no intersections found', () => {
    getPageComponentTypes.mockReturnValue(['unknownType']);

    const result = getPageConfigWrapperTypes({});

    expect(result).toEqual([]);
  });

  it('should return empty array if page component types is empty', () => {
    getPageComponentTypes.mockReturnValue([]);

    const result = getPageConfigWrapperTypes({});

    expect(result).toEqual([]);
  });
});
