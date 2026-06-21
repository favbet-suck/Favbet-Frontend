import { useState } from 'react';
import { AdapterLuxon } from '@mui/x-date-pickers/AdapterLuxon';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DateTime, Settings } from 'luxon';
import { Br, StorySmallContent } from '../../../helpers';
import { MaterialKeyboardDatePicker as KeyboardDatePicker } from './index';

const meta: Meta<typeof KeyboardDatePicker> = {
  title: 'Design System 2.0 / KeyboardDatePicker',
  component: KeyboardDatePicker,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof KeyboardDatePicker>;

const SizeComponent = () => {
  const [date, setDate] = useState<Date | null>(new Date('2021-01-03'));
  const [date1, setDate1] = useState<Date | null>(new Date('2021-01-03'));
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker date={date} onChange={setDate} size="s" />
        <Br />
        <KeyboardDatePicker date={date1} onChange={setDate1} size="m" />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

const PlaceholderComponent = () => {
  const [date, setDate] = useState<Date | null>(null);
  const [date1, setDate1] = useState<Date | null>(null);
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          size="s"
          placeholder="placeholder"
        />
        <Br />
        <KeyboardDatePicker
          date={date1}
          onChange={(prevDate) => setDate1(prevDate)}
          size="m"
          placeholder="placeholder"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

const DisabledComponent = () => {
  const [date, setDate] = useState<Date | null>(null);
  const [date1, setDate1] = useState<Date | null>(new Date());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={(newDate) => setDate(newDate)}
          placeholder="placeholder"
          disabled={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          disabled={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={(newDate) => setDate(newDate)}
          placeholder="placeholder"
          disabled={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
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

const IntentComponent = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  const [date1, setDate1] = useState<Date | null>(new Date());
  const [date2, setDate2] = useState<Date | null>(new Date());
  const [date3, setDate3] = useState<Date | null>(new Date());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          placeholder="placeholder"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          error={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date2}
          onChange={setDate2}
          placeholder="placeholder"
          success={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date3}
          onChange={setDate3}
          placeholder="placeholder"
          focus={true}
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          placeholder="placeholder"
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date1}
          onChange={setDate1}
          placeholder="placeholder"
          error={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
          date={date2}
          onChange={setDate2}
          placeholder="placeholder"
          success={true}
          size="m"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <KeyboardDatePicker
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

const ViewFormatDateComponent = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          format="yyyy/MM/dd"
        />
        <Br />
        <KeyboardDatePicker date={date} onChange={setDate} format="yy/m/d" />
        <Br />
        <KeyboardDatePicker date={date} onChange={setDate} format="d/M/yy" />
        <Br />
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          format="yyyy/MM/dd"
          size="m"
        />
        <Br />
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          format="yy/M/d"
          size="m"
        />
        <Br />
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          format="d/m/yy"
          size="m"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

const MinMaxDateComponent = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  const [date1, setDate1] = useState<Date | null>(new Date());
  const minDate = DateTime.now().minus({ days: 1 });
  const maxDate = DateTime.now().plus({ days: 1 });
  const currentLanguage = window.navigator.language || 'en';

  Settings.defaultLocale = currentLanguage;

  return (
    <LocalizationProvider adapterLocale={AdapterLuxon}>
      <StorySmallContent>
        <KeyboardDatePicker
          date={date}
          onChange={setDate}
          minDate={minDate.toJSDate()}
          maxDate={maxDate.toJSDate()}
        />
        <Br />
        <KeyboardDatePicker
          date={date1}
          onChange={setDate1}
          minDate={minDate.toJSDate()}
          maxDate={maxDate.toJSDate()}
          size="m"
        />
      </StorySmallContent>
    </LocalizationProvider>
  );
};

interface KeyboardDatePickerWithControlsProps {
  label?: string;
  placeholder?: string;
  format?: string;
  size?: 'xs' | 's' | 'm';
  labelSize?: 's' | 'm';
  disabled?: boolean;
  error?: boolean;
  extraPadding?: boolean;
}

const KeyboardDatePickerWithControls = (
  args: KeyboardDatePickerWithControlsProps
) => {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <LocalizationProvider dateAdapter={AdapterLuxon}>
      <KeyboardDatePicker
        {...args}
        date={date}
        onChange={(newDate) => setDate(newDate)}
      />
    </LocalizationProvider>
  );
};

export const WithControls: Story = {
  render: (args) => <KeyboardDatePickerWithControls {...args} />,
  args: {
    label: 'Date',
    placeholder: 'Select date',
    format: 'yyyy-MM-dd',
    size: 's',
    labelSize: 'm',
    disabled: false,
    error: false,
    extraPadding: false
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
    extraPadding: {
      control: 'boolean',
      description: 'Whether to add extra padding to the input'
    },
    date: {
      control: false
    },
    onChange: {
      control: false
    }
  },
  parameters: {
    controls: {
      expanded: true
    }
  },
  name: 'KeyboardDatePicker'
};

export const Size: Story = {
  render: () => <SizeComponent />
};

export const Placeholder: Story = {
  render: () => <PlaceholderComponent />
};

export const Disabled: Story = {
  render: () => <DisabledComponent />
};

export const Intent: Story = {
  render: () => <IntentComponent />
};

export const ViewFormatDate: Story = {
  render: () => <ViewFormatDateComponent />
};

export const MinMaxDate: Story = {
  render: () => <MinMaxDateComponent />
};
