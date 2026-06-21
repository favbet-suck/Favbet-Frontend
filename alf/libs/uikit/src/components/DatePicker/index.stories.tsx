import { FC, useState } from 'react';
import { AdapterLuxon } from '@mui/x-date-pickers/AdapterLuxon';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DateTime, Settings } from 'luxon';
import { Br, StorySmallContent } from '../../../helpers';
import { DatePicker } from './index';

const meta: Meta<typeof DatePicker> = {
  title: 'Design System 2.0 / DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A date picker component that allows users to select a date using a calendar popup. It supports various formats, sizes, and states like disabled and error.'
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

interface DatePickerWithControlsProps {
  label?: string;
  placeholder?: string;
  format?: string;
  size?: 'xs' | 's' | 'm';
  labelSize?: 's' | 'm';
  disabled?: boolean;
  error?: boolean;
}

const DatePickerWithControls = (args: DatePickerWithControlsProps) => {
  const [date, setDate] = useState<DateTime | null>(null);

  return (
    <LocalizationProvider dateAdapter={AdapterLuxon}>
      <DatePicker
        {...args}
        date={date}
        onChange={(newDate: DateTime | null) => setDate(newDate)}
      />
    </LocalizationProvider>
  );
};

export const WithControls: Story = {
  render: (args: DatePickerWithControlsProps) => (
    <DatePickerWithControls {...args} />
  ),
  args: {
    label: 'Date',
    placeholder: 'Select date',
    format: 'yyyy-MM-dd',
    size: 's',
    labelSize: 'm',
    disabled: false,
    error: false
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the date picker'
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when no date is selected'
    },
    format: {
      control: 'text',
      description: 'Date format (e.g., yyyy-MM-dd)'
    },
    size: {
      control: 'select',
      options: ['xs', 's', 'm'],
      description: 'Size of the input field'
    },
    labelSize: {
      control: 'select',
      options: ['s', 'm'],
      description: 'Size of the label text'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the date picker is disabled'
    },
    error: {
      control: 'boolean',
      description: 'Whether to show error state'
    },
    date: {
      control: false
    },
    onChange: {
      control: false
    },
    bottomElement: {
      control: false
    },
    views: {
      control: false
    }
  },
  parameters: {
    controls: {
      expanded: true
    }
  },
  name: 'DatePicker'
};

export const DatePickerSize: FC = () => {
  const [date, setDate] = useState<DateTime | null>(
    DateTime.fromSQL('2021-01-03')
  );
  const [date1, setDate1] = useState<DateTime | null>(
    DateTime.fromSQL('2021-01-03')
  );
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker date={date} onChange={setDate} size="s" />
        <Br />
        <DatePicker date={date1} onChange={setDate1} size="m" />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerPlaceholder: FC = () => {
  const [date, setDate] = useState<DateTime | null>(null);
  const [date1, setDate1] = useState<DateTime | null>(null);
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker
          date={date}
          onChange={setDate}
          size="s"
          placeholder="placeholder"
        />
        <Br />
        <DatePicker
          date={date1}
          onChange={setDate1}
          size="m"
          placeholder="placeholder"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerDisabled: FC = () => {
  const [date, setDate] = useState<DateTime | null>(null);
  const [date1, setDate1] = useState<DateTime | null>(DateTime.now());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker
          date={date}
          onChange={setDate}
          placeholder="placeholder"
          disabled={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          disabled={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date}
          onChange={setDate}
          placeholder="placeholder"
          disabled={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          disabled={true}
          size="m"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerIntent: FC = () => {
  const [date, setDate] = useState<DateTime | null>(DateTime.now());
  const [date1, setDate1] = useState<DateTime | null>(DateTime.now());
  const [date2, setDate2] = useState<DateTime | null>(DateTime.now());
  const [date3, setDate3] = useState<DateTime | null>(DateTime.now());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker date={date} onChange={setDate} placeholder="placeholder" />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          error={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date2}
          onChange={setDate2}
          placeholder="placeholder"
          success={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date3}
          onChange={setDate3}
          placeholder="placeholder"
          focus={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date}
          onChange={setDate}
          placeholder="placeholder"
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          error={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date2}
          onChange={setDate2}
          placeholder="placeholder"
          success={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          date={date3}
          onChange={setDate3}
          placeholder="placeholder"
          focus={true}
          size="m"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerViewLabel: FC = () => {
  const [date, setDate] = useState<DateTime | null>(null);
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker label="label" date={date} onChange={setDate} />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DatePicker
          label="label"
          date={date}
          onChange={setDate}
          size="m"
          labelSize="m"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerViewFormatDate: FC = () => {
  const [date, setDate] = useState<DateTime | null>(DateTime.now());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker date={date} onChange={setDate} format="yyyy/MM/dd" />
        <Br />
        <DatePicker date={date} onChange={setDate} format="yy/m/d" />
        <Br />
        <DatePicker date={date} onChange={setDate} format="d/M/yy" />
        <Br />
        <DatePicker
          date={date}
          onChange={setDate}
          format="yyyy/MM/dd"
          size="m"
        />
        <Br />
        <DatePicker date={date} onChange={setDate} format="yy/M/d" size="m" />
        <Br />
        <DatePicker date={date} onChange={setDate} format="d/m/yy" size="m" />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

export const DatePickerMinMaxDate = () => {
  const [date, setDate] = useState(new Date());
  const [date1, setDate1] = useState(new Date());
  const minDate = new Date();
  const maxDate = new Date();
  minDate.setDate(minDate.getDate() - 1);
  maxDate.setDate(maxDate.getDate() + 1);

  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <DatePicker
          date={date}
          onChange={(newDate: DateTime | null) => {
            if (newDate) {
              setDate(newDate.toJSDate());
            }
          }}
          size="s"
          minDate={minDate}
          maxDate={maxDate}
        />
        <Br />
        <DatePicker
          date={date1}
          onChange={(newDate: DateTime | null) => {
            if (newDate) {
              setDate1(newDate.toJSDate());
            }
          }}
          size="m"
          minDate={minDate}
          maxDate={maxDate}
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};
