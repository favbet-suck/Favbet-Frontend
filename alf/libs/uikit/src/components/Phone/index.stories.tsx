import { ComponentProps, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { Phone } from './index';
import { PhoneValue } from './types';

const meta: Meta<typeof Phone> = {
  title: 'Design System 2.0 / Phone',
  component: Phone,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Phone input component with country code selection and validation.'
      }
    },
    controls: {
      expanded: true
    }
  },
  argTypes: {
    value: {
      control: false,
      description: 'Phone value object with code and number'
    },
    phoneCodes: {
      control: false,
      description: 'List of available phone codes'
    },
    onChange: {
      action: 'changed',
      description: 'Callback fired when the phone value changes'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the phone input is disabled'
    },
    size: {
      control: 'select',
      options: ['s', 'm'],
      description: 'Size of the phone input'
    },
    intent: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description: 'Visual intent of the phone input'
    },
    defaultCountry: {
      control: 'text',
      description: 'Default country code'
    },
    maskChar: {
      control: 'text',
      description: 'Character used for masking'
    },
    preventOnChangeValidating: {
      control: 'boolean',
      description: 'Prevent onChange validation'
    },
    'data-role': {
      control: 'text',
      description: 'Custom data-role attribute for testing'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Phone>;

const useGetControls = (
  number = '',
  code = '',
  isoCode = ''
): [PhoneValue, (newValue: PhoneValue) => void] => {
  const [value, setValue] = useState<PhoneValue>({ number, code, isoCode });

  return [
    value,
    (newValue: PhoneValue) => {
      setValue(newValue);
    }
  ];
};

interface PhoneCode {
  countryCode: string;
  iso1Code: string;
  gdpr: number;
  phoneCode: string;
  countryName: string;
}

const phoneCodes: PhoneCode[] = [
  {
    countryCode: 'af',
    iso1Code: 'AF',
    gdpr: 1,
    phoneCode: '93',
    countryName: 'Afghanistan'
  },
  {
    countryCode: 'al',
    iso1Code: 'AL',
    gdpr: 1,
    phoneCode: '355',
    countryName: 'Albania'
  },
  {
    countryCode: 'dz',
    iso1Code: 'DZ',
    gdpr: 1,
    phoneCode: '213',
    countryName: 'Algeria'
  },
  {
    countryCode: 'ad',
    iso1Code: 'AD',
    gdpr: 1,
    phoneCode: '376',
    countryName: 'Andorra'
  },
  {
    countryCode: 'ao',
    iso1Code: 'AO',
    gdpr: 0,
    phoneCode: '244',
    countryName: 'Angola'
  },
  {
    countryCode: 'aq',
    iso1Code: 'AQ',
    gdpr: 0,
    phoneCode: '672',
    countryName: 'Antarctica'
  },
  {
    countryCode: 'ar',
    iso1Code: 'AR',
    gdpr: 0,
    phoneCode: '54',
    countryName: 'Argentina'
  },
  {
    countryCode: 'am',
    iso1Code: 'AM',
    gdpr: 0,
    phoneCode: '374',
    countryName: 'Armenia'
  },
  {
    countryCode: 'az',
    iso1Code: 'AZ',
    gdpr: 0,
    phoneCode: '994',
    countryName: 'Azerbaijan'
  },
  {
    countryCode: 'bh',
    iso1Code: 'BH',
    gdpr: 0,
    phoneCode: '973',
    countryName: 'Bahrain'
  },
  {
    countryCode: 'bd',
    iso1Code: 'BD',
    gdpr: 0,
    phoneCode: '880',
    countryName: 'Bangladesh'
  },
  {
    countryCode: 'by',
    iso1Code: 'BY',
    gdpr: 0,
    phoneCode: '375',
    countryName: 'Belarus'
  },
  {
    countryCode: 'be',
    iso1Code: 'BE',
    gdpr: 0,
    phoneCode: '32',
    countryName: 'Belgium'
  },
  {
    countryCode: 'bz',
    iso1Code: 'BZ',
    gdpr: 0,
    phoneCode: '501',
    countryName: 'Belize'
  }
];

const DefaultComponent = (args: ComponentProps<typeof Phone>) => {
  const [value, onChange] = useGetControls();
  return (
    <Box direction="column" style={{ height: 400 }}>
      <Box style={{ width: 300 }}>
        <Phone
          {...args}
          phoneCodes={phoneCodes}
          onChange={onChange}
          value={value}
        />
      </Box>
      <Box top="m" />
    </Box>
  );
};

export const Default: Story = {
  render: (args) => <DefaultComponent {...args} />,
  args: {
    size: 'm',
    intent: 'default',
    defaultCountry: 'AQ',
    disabled: false,
    maskChar: '_',
    preventOnChangeValidating: false,
    'data-role': ''
  },
  name: 'Phone'
};
