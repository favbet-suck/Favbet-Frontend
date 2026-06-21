import { FC, ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '@namespace/icons2';
import { Box } from '../Box';
import { List } from './index';

interface LocalizedNavLinkProps {
  children: ReactNode;
}

const meta: Meta<typeof List> = {
  title: 'Design System 2.0 / List',
  component: List,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof List>;

const items = [
  {
    Icon: <Icon name="icons/sport/id-1" />,
    count: 1253,
    icon: 'soccer',
    id: 1,
    isPinned: false,
    link: '/sports/sport/soccer',
    title: 'Футбол'
  },
  {
    Icon: <Icon name="icons/sport/id-184" />,
    count: 42,
    icon: 'eFootball',
    id: 184,
    isPinned: false,
    link: '/sports/sport/playstation-games',
    title: 'Е-Футбол'
  },
  {
    Icon: <Icon name="icons/sport/id-23" />,
    count: 141,
    icon: 'basketball',
    id: 23,
    isPinned: false,
    link: '/sports/sport/basketball',
    title: 'Баскетбол'
  },
  {
    Icon: <Icon name="icons/sport/id-185" />,
    count: 8,
    icon: 'basketball',
    id: 185,
    isPinned: false,
    link: '/sports/sport/e-basketball',
    title: 'Е-Баскетбол'
  },
  {
    Icon: <Icon name="icons/sport/id-149" />,
    count: 149,
    icon: 'tennis',
    id: 2,
    isPinned: false,
    link: '/sports/sport/tennis',
    title: 'Теннис'
  }
];

const isActive = (link: string) => link === '/sports/sport/tennis';

const LocalizedNavLink: FC<LocalizedNavLinkProps> = ({ children }) => {
  return (
    <Box
      style={{
        width: '100%',
        maxWidth: '300px',
        margin: 'var(--b-spacing-xxs)'
      }}
    >
      {children}
    </Box>
  );
};

export const Default: Story = {
  render: () => (
    <Box direction="column">
      <List
        items={items}
        LocalizedNavLink={LocalizedNavLink}
        isActive={isActive}
      />
    </Box>
  )
};
