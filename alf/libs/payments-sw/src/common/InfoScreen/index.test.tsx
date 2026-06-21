import { render } from '@testing-library/react';
import { InfoScreen } from './index';

jest.mock('@alf/uikit', () => ({
  AText: (props: unknown) => global.mockComponent('AText')(props),
  Box: (props: unknown) => global.mockComponent('Box')(props),
  Button: (props: unknown) => global.mockComponent('Button')(props)
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: unknown) => global.mockComponent('Icon')(props),
  Image: (props: unknown) => global.mockComponent('Image')(props)
}));

describe('payments-sw/src/common/InfoScreen', () => {
  it('should render with props', () => {
    const { container } = render(
      <InfoScreen
        title="personalOffice.balance.sw.forms.withdraw.pix.emptyCardsText"
        image="wallet"
        actionProps={{}}
        actionTitle="personalOffice.balance.sw.forms.withdraw.pix.emptyCards.action.title"
        icon="icon"
      />
    );
    expect(container).toMatchSnapshot();
  });
});
