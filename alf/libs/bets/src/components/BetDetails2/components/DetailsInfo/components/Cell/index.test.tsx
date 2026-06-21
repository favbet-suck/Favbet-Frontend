import { render } from '@testing-library/react';
import { Cell } from './index';

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo/components/Cell', () => {
  it('should render Cell', () => {
    const { container } = render(
      <Cell
        header="random-header"
        data="random-data"
        icon="random-icon"
        dataRoles={{
          titleDataRole: 'random-title-data-role',
          infoDataRole: 'random-info-data-role'
        }}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
