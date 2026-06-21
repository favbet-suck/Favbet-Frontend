import { FC, ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { SubMenu } from './index';

interface MainMenuItem {
  id: string;
  link: string;
  title: string;
}

interface NavLinkProps {
  className?: string;
  activeClassName?: string;
  isActive: () => boolean;
  children?: ReactNode;
}

const meta: Meta<typeof SubMenu> = {
  title: 'Design System 2.0 / SubMenu',
  component: SubMenu,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof SubMenu>;

const Link: FC<NavLinkProps> = ({
  children,
  className,
  activeClassName,
  isActive
}) => {
  const isLinkActive = isActive();

  return (
    <Box className={`${className} ${isLinkActive ? activeClassName : ''}`}>
      {children}
    </Box>
  );
};

const mainMenuItems: MainMenuItem[] = [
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

const DefaultComponent: FC = () => (
  <Box>
    <SubMenu
      mainMenuItems={mainMenuItems}
      NavLink={Link}
      isActive={(link) => link === '/sports/sport'}
      isDesktop={true}
    />
  </Box>
);

const SecondaryItemsComponent: FC = () => (
  <Box>
    <SubMenu
      mainMenuItems={mainMenuItems}
      SecondaryItems={<Box>Secondary Items</Box>}
      NavLink={Link}
      isActive={(link) => link === '/sports/sport'}
      isDesktop={true}
    />
  </Box>
);

export const Default: Story = {
  render: () => <DefaultComponent />
};

export const SecondaryItems: Story = {
  render: () => <SecondaryItemsComponent />
};
