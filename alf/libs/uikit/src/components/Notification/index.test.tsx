import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Notification } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => {
    return [
      {},
      {
        elementsConfig: {}
      }
    ];
  }),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Notification', () => {
  it('should render Notification with default params', () => {
    const { container } = render(
      <Notification onClose={() => {}} message="" />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Notification with additional params', () => {
    const { container } = render(
      <Notification
        buttonLabel="test"
        onClose={() => {}}
        className=""
        message=""
      />
    );
    expect(container).toMatchSnapshot();
  });
});
