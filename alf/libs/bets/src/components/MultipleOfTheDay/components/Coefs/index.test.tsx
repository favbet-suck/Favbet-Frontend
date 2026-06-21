import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Coefs } from './index';

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null
}));

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

describe('libs/bets/MultipleOfTheDay/Coefs', () => {
  it('should render Coefs content', () => {
    const { container } = render(
      <Coefs
        ids={['randomId']}
        coefs={{ randomId: 'randomId' }}
        currentId="randomCurrentID"
        onClick={jest.fn()}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
