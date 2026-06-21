import { ComponentProps, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import type {
  FlagCountryISO,
  FlagCountryName
} from '@namespace/flags-icons/types';
import { Flag } from '@namespace/icons2';
import { Box } from '../Box';
import { PhoneSearch } from './index';

const meta: Meta<typeof PhoneSearch> = {
  title: 'Design System 2.0 / PhoneSearch',
  component: PhoneSearch,
  tags: ['autodocs'],
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
PhoneSearch is a component for phone number input with country code search and selection functionality.

### Features
- Country search by name or code
- Phone number validation
- Support for different states (error, success)
- Customizable size and style
- Input mask support for different countries

### Basic Usage
\`\`\`tsx
import { PhoneSearch } from '@namespace/uikit';

const MyComponent = () => {
  const [value, setValue] = useState({ number: '', isoCode: '' });

  return (
    <PhoneSearch
      value={value}
      onChange={setValue}
      defaultCountry="UA"
      codesListItems={phoneCodes}
    />
  );
};
\`\`\`
`
      }
    }
  },
  argTypes: {
    value: {
      control: false,
      description: 'Phone value object with number and isoCode'
    },
    codesListItems: {
      control: false,
      description: 'List of available phone codes with country information'
    },
    onChange: {
      action: 'changed',
      description: 'Callback fired when the phone value changes'
    },
    onBlur: {
      action: 'blur',
      description: 'Callback fired when the input loses focus'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the phone input is disabled'
    },
    inputSize: {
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
    'data-role': {
      control: 'text',
      description: 'Custom data-role attribute for testing'
    },
    isFullFieldBorder: {
      control: 'boolean',
      description: 'Whether to show full field border'
    },
    isNeedSearchBorder: {
      control: 'boolean',
      description: 'Whether to show search input border'
    },
    disableFlagsSelection: {
      control: 'boolean',
      description: 'Whether to disable flag selection'
    },
    isNeedContentBorder: {
      control: 'boolean',
      description: 'Whether to show content border'
    },
    minNumberLength: {
      control: 'number',
      description: 'Minimum length of phone number'
    },
    codesListProps: {
      control: false
    },
    bottomElement: {
      control: false
    },
    classNames: {
      control: false
    }
  }
};

export default meta;
type Story = StoryObj<typeof PhoneSearch>;

// Define a type for the phone code data
interface PhoneCode {
  countryCode: string;
  iso1Code: string;
  gdpr: number;
  phoneCode: string;
  countryName: string;
}

// Define a type for the control values
interface ControlValue {
  number: string;
  code: string;
  isoCode: string;
}

const useGetControls = ({
  number = '380',
  code = '',
  isoCode = 'UA'
}: ControlValue) => {
  const [value, setValue] = useState<ControlValue>({ number, code, isoCode });

  return [
    value,
    (newValue: ControlValue) => {
      setValue(newValue);
    }
  ] as const;
};

const phoneCodes: PhoneCode[] = [
  {
    countryCode: 'af',
    iso1Code: 'UZ',
    gdpr: 1,
    phoneCode: '93',
    countryName: 'Uzbekistn'
  },
  {
    countryCode: 'af',
    iso1Code: 'KW',
    gdpr: 1,
    phoneCode: '93',
    countryName: 'Kwait'
  },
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
    countryCode: 'ua',
    iso1Code: 'UA',
    gdpr: 0,
    phoneCode: '380',
    countryName: 'Ukraine'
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

const phoneDataSearch = phoneCodes.map((item) => {
  return {
    ...item,
    title: `+${item.phoneCode} ${item.countryName}`,
    value: item.iso1Code,
    iconElement: (
      <Flag
        key={item.iso1Code}
        iso={item.iso1Code as FlagCountryISO}
        name={item.countryName as FlagCountryName}
        style={{ minWidth: 16, marginRight: 8 }}
      />
    )
  };
});

const DefaultComponent = (args: ComponentProps<typeof PhoneSearch>) => {
  const [value1, onChange1] = useGetControls({
    number: '380',
    code: '',
    isoCode: 'UA'
  });

  return (
    <Box direction="column" style={{ height: 400 }}>
      <Box style={{ width: 300 }}>
        <PhoneSearch
          {...args}
          codesListItems={phoneDataSearch}
          onChange={(value) => onChange1({ ...value, code: value.isoCode })}
          value={value1}
        />
      </Box>
    </Box>
  );
};

export const Default: Story = {
  render: (args) => <DefaultComponent {...args} />,
  args: {
    inputSize: 'm',
    intent: 'default',
    defaultCountry: 'UA',
    disabled: false,
    isFullFieldBorder: false,
    isNeedSearchBorder: true,
    disableFlagsSelection: false,
    isNeedContentBorder: false,
    minNumberLength: 0,
    'data-role': ''
  },
  name: 'PhoneSearch'
};
