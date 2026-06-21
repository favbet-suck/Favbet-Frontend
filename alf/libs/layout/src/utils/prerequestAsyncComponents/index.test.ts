import { prerequestAsyncComponents } from './index';

const MockComponent: () => string = () => '<div>Mock</div>';

describe('prerequestAsyncComponents', () => {
  const requestMock = jest.fn().mockResolvedValue(MockComponent);

  it('pre-requests only required components when isUseLazyForRest is false', async () => {
    const componentsMap = {
      'promotions-wrapper': {
        async: true as const,
        request: requestMock
      },
      'preMatch-sports-menu': {
        async: true as const,
        request: requestMock
      },
      'preMatch-filter-menu': {}
    };

    const result = await prerequestAsyncComponents(
      ['promotions-wrapper'],
      // @ts-expect-error test
      componentsMap,
      false
    );

    expect(requestMock).toHaveBeenCalled();
    expect(Object.keys(result)).toEqual(['promotions-wrapper']);
    expect(result['promotions-wrapper']).toBe(MockComponent);
  });

  it('wraps remaining async components in React.lazy when isUseLazyForRest is true', async () => {
    const componentsMap = {
      'preMatch-sports-menu': {
        async: true as const,
        request: requestMock
      },
      'preMatch-sports-categories-menu': {
        async: true as const,
        request: requestMock
      },
      'preMatch-filter-menu': {}
    };

    const result = await prerequestAsyncComponents(
      ['banner'],
      // @ts-expect-error test
      componentsMap,
      true
    );

    expect(Object.keys(result)).toEqual([
      'preMatch-sports-menu',
      'preMatch-sports-categories-menu'
    ]);

    expect(typeof result['preMatch-sports-menu']).toBe('object');
  });
});
