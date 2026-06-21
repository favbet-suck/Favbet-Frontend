import { render } from '@testing-library/react';
import { Icon } from '@namespace/icons2';
import MandatoryLimitsInfoMessage from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: jest
    .fn()
    .mockImplementation((props: Record<string, unknown>) => (
      <div {...props}>Icon</div>
    ))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    gamingActivity: '/gamingActivity',
    responsibleGambling: '/responsibleGambling'
  }),
  useResponsibleGamblingV2: jest.fn().mockReturnValue({
    isResponsibleGamblingV2: false
  })
}));

describe('MandatoryLimitsInfoMessage', () => {
  it('should render correct layout', () => {
    const { container } = render(<MandatoryLimitsInfoMessage />);

    expect(container).toMatchSnapshot();
  });

  it('should render Icon component with correct props', () => {
    render(<MandatoryLimitsInfoMessage />);

    expect(Icon).toHaveBeenCalledWith(
      {
        className: 'icon',
        name: 'icons/user_menu/responsible',
        color: 'notification_icon',
        size: 'l'
      },
      undefined
    );
  });
});
