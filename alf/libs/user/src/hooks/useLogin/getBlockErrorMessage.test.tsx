import { getBlockErrorMessage } from './getBlockErrorMessage';

describe('getBlockErrorMessage', () => {
  const mockT = jest.fn((key) => key);

  it('should return the correct error key when blockCode is not multi_acc', () => {
    const result = getBlockErrorMessage({
      blockCode: 'test_error',
      t: mockT
    });

    expect(result).toEqual('web.login.error.test_error');
  });

  it('should return a React element with formatted error message when blockCode is multi_acc', () => {
    const result = getBlockErrorMessage({
      blockCode: 'multi_acc',
      mainAccountEmail: 'test@example.com',
      t: mockT
    });

    expect(result).toMatchObject({
      type: 'span',
      props: {
        dangerouslySetInnerHTML: {
          __html: expect.any(String)
        }
      }
    });
  });
});
