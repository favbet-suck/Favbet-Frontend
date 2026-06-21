import { render } from '@testing-library/react';
import { SubMenu } from './index';

const mainMenuItems = [
  {
    id: 'sports',
    link: '/sports/sport',
    title: 'Спорт'
  },
  {
    id: 'results',
    link: '/results',
    title: 'Результаты'
  }
];

describe('libs/uikit/SubMenu', () => {
  it('should render with empty data role', () => {
    const { container } = render(
      <SubMenu
        mainMenuItems={mainMenuItems}
        NavLink={() => <div />}
        isActive={() => true}
        isDesktop={true}
      />
    );

    const result = container.querySelector('[data-role="submenu-container"]');

    expect(result).toBeNull();
  });

  it('should render with defined data role', () => {
    const { container } = render(
      <SubMenu
        containerDataRole="submenu-container"
        mainMenuItems={mainMenuItems}
        NavLink={() => <div />}
        isActive={() => true}
        isDesktop={true}
      />
    );

    const result = container.querySelector('[data-role="submenu-container"]');

    expect(result).toBeInTheDocument();
  });
});
