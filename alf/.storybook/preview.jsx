/** @type { import('@storybook/react-webpack5').Preview } */
import { ThemeDecorator } from './ThemeDecorator';

import '../libs/themes/src/bosons/bosons.css';
import '../libs/themes/src/themes/favbet_light.css';
import '../libs/themes/src/themes/favbet_dark.css';
import '../libs/themes/src/themes/egypt_dark.css';
import '../libs/themes/src/themes/crypto_dark.css';
import '../libs/themes/src/themes/casinoua_dark.css';

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    },
    themes: {
      default: 'favbet_light',
      list: [
        { name: 'favbet_light', class: ['favbet', 'light'], color: '#00aced' },
        { name: 'favbet_dark', class: ['favbet', 'dark'], color: '#1a1a1a' },
        { name: 'egypt_dark', class: ['egypt', 'dark'], color: '#1a1a1a' },
        {
          name: 'crypto_dark',
          class: ['crypto_casino', 'dark'],
          color: '#1a1a1a'
        },
        { name: 'casinoua_dark', class: ['casinoua', 'dark'], color: '#1a1a1a' }
      ]
    }
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'favbet_light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          {
            value: 'favbet_light',
            title: 'Favbet Light',
            icon: 'circlehollow'
          },
          {
            value: 'favbet_dark',
            title: 'Favbet Dark',
            icon: 'circle'
          },
          {
            value: 'egypt_dark',
            title: 'Egypt Dark',
            icon: 'circle'
          },
          {
            value: 'crypto_dark',
            title: 'Crypto Dark',
            icon: 'circle'
          },
          {
            value: 'casinoua_dark',
            title: 'Casinoua Dark',
            icon: 'circle'
          }
        ],
        showName: true,
        dynamicTitle: true,
        title: 'Theme'
      }
    }
  },
  decorators: [
    ThemeDecorator,
    (Story, context) => {
      if (!context.globals.theme) {
        context.globals.theme = 'favbet_light';
      }
      const { theme } = context.globals;
      const themeClasses = preview.parameters.themes.list.find(
        (t) => t.name === theme
      )?.class || ['favbet', 'light'];
      return (
        <div className={themeClasses.join(' ')}>
          <Story />
        </div>
      );
    }
  ],
  tags: ['autodocs']
};

export default preview;
