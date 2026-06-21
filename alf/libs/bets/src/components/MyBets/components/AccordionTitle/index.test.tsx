import { render } from '@testing-library/react';
import { AccordionTitle } from './index';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />
}));

describe('bets/components/MyBets/AccordionTitle', () => {
  it('should render AccordionTitle', () => {
    const { container } = render(
      <AccordionTitle title="randomTitle" subTitle="randomSubtitle" />
    );

    expect(container).toMatchSnapshot();
  });
});
