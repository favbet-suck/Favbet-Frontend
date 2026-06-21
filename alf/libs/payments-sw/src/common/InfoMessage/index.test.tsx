import { render } from '@testing-library/react';
import { InfoMessage } from './index';

jest.mock('@alf/uikit', () => ({
  InfoMessage: (props: unknown[]) =>
    global.mockComponent('InfoMessage')({
      ...props,
      'data-testid': 'infoMessage'
    })
}));

describe('payments-sw/src/common/InfoMessage', () => {
  it('should render with props', () => {
    const { getByTestId } = render(
      <InfoMessage message="personalOffice.balance.sw.deposit.airCash.forms.attentionMessage3" />
    );
    const infoMessageNode = getByTestId('infoMessage');
    expect(infoMessageNode).toBeInTheDocument();
  });
});
