import { PropsWithChildren } from 'react';
import { render } from '@testing-library/react';
import { Accordion } from './index';

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: PropsWithChildren) => global.mockComponent('Icon')(props)
}));

describe('@alf-uikit/src/components/Accordion', () => {
  it('should render Accordion with default params', () => {
    const { container } = render(
      <Accordion>
        <div>Accordion content</div>
      </Accordion>
    );
    const inputNode = container.querySelector('.header') as HTMLElement;
    if (inputNode) {
      inputNode.click();
    }
    expect(container).toMatchSnapshot();
  });

  it.each(['expand', 'collapse'])(
    'should render Accordion with icon and withArrow %s',
    (state) => {
      const { container } = render(
        <Accordion withArrows={true} isOpen={state !== 'expand'}>
          <div>Accordion content</div>
        </Accordion>
      );
      const inputNode = container.querySelector('.header') as HTMLElement;
      if (inputNode) {
        inputNode.click();
      }
      expect(container).toMatchSnapshot();
    }
  );
});
