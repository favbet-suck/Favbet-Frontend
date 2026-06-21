import { useUpdatePhoneNumber2 } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    [],
    { UPDATE_PHONE: jest.fn(() => Promise.resolve(true)) }
  ]),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((f) => f()),
  useState: jest.fn(() => [false, () => true])
}));

// todo write proper tests
xdescribe('user/src/hooks/useUpdatePhoneNumber2', () => {
  it('test useUpdatePhoneNumber', async () => {
    const action = jest.fn();
    useUpdatePhoneNumber2();

    expect(action).toHaveBeenCalledTimes(0);
  });
});
