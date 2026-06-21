import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Overlay } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Overlay', () => {
  it('should render Overlay with default params', () => {
    const { container } = render(<Overlay />);
    const inputNode = container.querySelector('.overlay');
    if (inputNode instanceof HTMLElement) {
      inputNode.click();
    }
    expect(container).toMatchSnapshot();
  });
});
