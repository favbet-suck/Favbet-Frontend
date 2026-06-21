import { filter } from './index';

describe('useFilter mock', () => {
  it('exposes default filter shape', () => {
    expect(filter).toEqual({
      currentPage: 1,
      pageSize: 1,
      stateList: [0, 1, 100, 2]
    });
  });
});
