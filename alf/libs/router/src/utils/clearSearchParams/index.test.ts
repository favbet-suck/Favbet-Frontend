import { clearSearchParams } from './index';

describe('clearSearchParams', () => {
  let replaceStateMock: jest.SpyInstance;

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      writable: true,
      value: {
        origin: 'https://favbet.com',
        pathname: '/page',
        search: '?test=123'
      }
    });

    replaceStateMock = jest
      .spyOn(window.history, 'replaceState')
      .mockImplementation(() => {});
  });

  afterEach(() => {
    replaceStateMock.mockRestore();
  });

  it('should call replaceState with URL without search params', () => {
    clearSearchParams();

    expect(replaceStateMock).toHaveBeenCalledWith(
      {},
      '',
      'https://favbet.com/page'
    );
  });

  it('should not call replaceState if there are no search params', () => {
    Object.defineProperty(window.location, 'search', {
      writable: true,
      value: ''
    });

    clearSearchParams();

    expect(replaceStateMock).not.toHaveBeenCalled();
  });
});
