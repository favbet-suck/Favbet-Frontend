import { useSetLineView } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [[], { SET_LINE_VIEW: jest.fn() }]),
  useEffect: jest.fn((f) => f())
}));

describe('user/src/hooks/useSetLineView', () => {
  it('test useSetLineView', async () => {
    const result = useSetLineView();

    expect(result).toEqual(undefined);
  });
});
