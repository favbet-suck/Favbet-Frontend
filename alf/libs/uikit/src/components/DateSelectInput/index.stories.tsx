import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DateTime } from 'luxon';
import { Br, StorySmallContent } from '../../../helpers';
import { DateSelectInput } from './index';

const meta: Meta<typeof DateSelectInput> = {
  title: 'Design System 2.0 / DateSelectInput',
  component: DateSelectInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A native wheel-picker date input component that provides separate selectors for day, month, and year. ' +
          'Optimized for mobile devices with a native wheel-picker interface. ' +
          'Supports validation, min/max dates, and various display formats.'
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof DateSelectInput>;

interface DateSelectInputWithControlsProps {
  label?: string;
  size?: 'xs' | 's' | 'm';
  labelSize?: 's' | 'm';
  disabled?: boolean;
  error?: boolean;
  dayPlaceholder?: string;
  monthPlaceholder?: string;
  yearPlaceholder?: string;
}

const DateSelectInputWithControls = ({
  dayPlaceholder,
  monthPlaceholder,
  yearPlaceholder,
  ...args
}: DateSelectInputWithControlsProps) => {
  const [date, setDate] = useState<DateTime | null>(null);

  return (
    <DateSelectInput
      {...args}
      date={date}
      onChange={(newDate: DateTime | null) => setDate(newDate)}
      dayPlaceholder={dayPlaceholder || 'DD'}
      monthPlaceholder={monthPlaceholder || 'MM'}
      yearPlaceholder={yearPlaceholder || 'YYYY'}
    />
  );
};

export const Basic = {
  render: (args: DateSelectInputWithControlsProps) => (
    <DateSelectInputWithControls {...args} />
  ),
  args: {
    label: 'Birth Date',
    size: 's',
    labelSize: 'm',
    disabled: false,
    error: false,
    dayPlaceholder: 'DD',
    monthPlaceholder: 'MM',
    yearPlaceholder: 'YYYY'
  }
} satisfies Story;

const ValidationExample = () => {
  const [date, setDate] = useState<DateTime | null>(null);
  const minDate = DateTime.now().minus({ years: 100 });
  const maxDate = DateTime.now();

  return (
    <StorySmallContent>
      <DateSelectInput
        label="Birth Date"
        date={date}
        onChange={setDate}
        minDate={minDate}
        maxDate={maxDate}
        minDateMessage="Date cannot be earlier than 100 years ago"
        maxDateMessage="Date cannot be in the future"
        invalidDateMessage="Please enter a valid date"
        dayPlaceholder="DD"
        monthPlaceholder="MM"
        yearPlaceholder="YYYY"
      />
    </StorySmallContent>
  );
};

export const WithValidation = {
  render: () => <ValidationExample />
} satisfies Story;

const ErrorStatesExample = () => {
  const [date, setDate] = useState<DateTime | null>(null);

  return (
    <>
      <StorySmallContent>
        <DateSelectInput
          label="Invalid Date"
          date={date}
          onChange={setDate}
          error={true}
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DateSelectInput
          label="With Error Message"
          date={date}
          onChange={setDate}
          error={true}
          invalidDateMessage="Please select a valid date"
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
        />
      </StorySmallContent>
    </>
  );
};

export const ErrorStates = {
  render: () => <ErrorStatesExample />
} satisfies Story;

const SizesExample = () => {
  const [date, setDate] = useState<DateTime | null>(null);

  return (
    <>
      <StorySmallContent>
        <DateSelectInput
          label="Small Size"
          date={date}
          onChange={setDate}
          size="s"
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
        />
      </StorySmallContent>
      <Br />
      <StorySmallContent>
        <DateSelectInput
          label="Medium Size"
          date={date}
          onChange={setDate}
          size="m"
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
        />
      </StorySmallContent>
    </>
  );
};

export const Sizes = {
  render: () => <SizesExample />
} satisfies Story;

const DisabledStateExample = () => {
  const [date, setDate] = useState<DateTime | null>(DateTime.now());

  return (
    <StorySmallContent>
      <DateSelectInput
        label="Disabled Input"
        date={date}
        onChange={setDate}
        disabled={true}
        dayPlaceholder="DD"
        monthPlaceholder="MM"
        yearPlaceholder="YYYY"
      />
    </StorySmallContent>
  );
};

export const DisabledState = {
  render: () => <DisabledStateExample />
} satisfies Story;
