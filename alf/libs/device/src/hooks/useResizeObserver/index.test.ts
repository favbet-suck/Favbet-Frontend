import { RefObject } from 'react';
import { renderHook } from '@testing-library/react';
import { useResizeObserver } from './index';

type RefType = RefObject<HTMLElement | null>;
type RenderResult = { result: { current: [number, number] } };

jest.mock('lodash-es', () => ({
  debounce: jest.fn((data) => {
    data([{ contentRect: { width: 300, height: 300 } }]);
    return () => data;
  })
}));

describe('@socket/hooks/useScreenSize', () => {
  const renderUseResizeObserver = (ref?: RefType): RenderResult =>
    renderHook(() => useResizeObserver(ref)) as unknown as RenderResult;

  it('should return screenWidth and screenHeight', () => {
    const { result } = renderUseResizeObserver();

    expect(result.current).toEqual([300, 300]);
  });

  it('should return ref element width and height', () => {
    const ref: RefType = {
      current: document.createElement('div')
    };
    const { result } = renderUseResizeObserver(ref);

    expect(result.current).toEqual([300, 300]);
  });

  it('check case with empty ref', () => {
    const { result } = renderUseResizeObserver({ current: null });

    expect(result.current).toEqual([0, 0]);
  });
});
