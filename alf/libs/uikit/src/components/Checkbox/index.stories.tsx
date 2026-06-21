import { useEffect, useState } from 'react';
import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Br, StorySmallContent } from '../../../helpers';
import { Box } from '../Box';
import { Checkbox, CheckboxProps } from './index';

import styles from './stories.module.css';

const argTypes: Partial<ArgTypes<CheckboxProps>> = {
  label: {
    control: { type: 'text' },
    description: 'Label text for the checkbox'
  },
  checked: {
    control: { type: 'boolean' },
    description: 'Whether the checkbox is checked'
  },
  disabled: {
    control: { type: 'boolean' },
    description: 'Whether the checkbox is disabled'
  },
  size: {
    control: { type: 'select' },
    options: [undefined, 's', 'm'],
    description: 'Size of the checkbox'
  },
  name: {
    control: { type: 'text' },
    description: 'Name attribute for the checkbox input'
  },
  truncateText: {
    control: { type: 'boolean' },
    description: 'Whether to truncate the label text with ellipsis'
  },
  'data-role': {
    control: { type: 'text' },
    description: 'Data attribute for testing and identification purposes'
  },
  onChange: {
    control: { disable: true }
  },
  onBlur: {
    control: { disable: true }
  },
  onClick: {
    control: { disable: true }
  },
  className: {
    control: { disable: true }
  },
  inputRef: {
    control: { disable: true }
  },
  iconElement: {
    control: { disable: true }
  },
  classNames: {
    control: { disable: true }
  }
};

const argTypesWithoutControl = Object.entries(argTypes).reduce(
  (acc, [key, value]) => ({
    ...acc,
    [key]: {
      ...value,
      control: false
    }
  }),
  {}
);

const meta: Meta<typeof Checkbox> = {
  title: 'Design System 2.0 / Checkbox',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component: `
The Checkbox component is a form control that allows users to select one or more options from a set of choices.

## Features
- Customizable sizes (small and medium)
- Disabled state
- Custom styling through classNames
- Label text with optional truncation
- Controlled and uncontrolled states
- Custom icon support

## Usage
\`\`\`tsx
import { Checkbox } from '@namespace/uikit';

<Checkbox
  label="Accept terms and conditions"
  checked={isChecked}
  onChange={handleChange}
  size="m"
/>
\`\`\`

## Props
- \`label\`: Text label for the checkbox
- \`checked\`: Whether the checkbox is checked
- \`disabled\`: Whether the checkbox is disabled
- \`size\`: Size of the checkbox ('s' | 'm')
- \`name\`: Name attribute for the checkbox input
- \`truncateText\`: Whether to truncate the label text
- \`onChange\`: Callback when the checkbox state changes
- \`classNames\`: Custom class names for styling
  - \`checkboxClassName\`: Class for the checkbox container
  - \`checkedClassName\`: Class for the checked state
  - \`labelClassName\`: Class for the label
        `
      }
    },
    controls: {
      expanded: true
    }
  },
  argTypes
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

const DefaultStory = (args: Parameters<typeof Checkbox>[0]) => {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(!!args?.checked);
  }, [args?.checked]);

  return (
    <Box className={styles.storyWrapper}>
      <StorySmallContent>
        <Checkbox
          {...args}
          checked={checked}
          onChange={() => setChecked((prev) => !prev)}
        />
      </StorySmallContent>
    </Box>
  );
};

export const Default: Story = {
  render: (args) => <DefaultStory {...args} />,
  args: {
    label: 'Check me',
    size: 's'
  },
  name: 'Checkbox'
};

const CheckboxViewStory = () => {
  const [checked, setChecked] = useState(false);
  const [checked2, setChecked2] = useState(false);

  return (
    <Box className={styles.storyWrapper}>
      <StorySmallContent>
        <Checkbox
          checked={checked}
          name="name1"
          onChange={() => setChecked((prev) => !prev)}
        />
        <Br />
        <Checkbox
          checked={checked2}
          size="m"
          name="name2"
          onChange={() => setChecked2((prev) => !prev)}
        />
      </StorySmallContent>
    </Box>
  );
};

export const CheckboxView: Story = {
  argTypes: argTypesWithoutControl,
  render: () => <CheckboxViewStory />
};

const CheckboxColorStory = () => {
  const [checked, setChecked] = useState(false);
  const [checked2, setChecked2] = useState(false);

  return (
    <Box className={styles.storyWrapper}>
      <StorySmallContent>
        <Checkbox
          checked={checked}
          onChange={() => setChecked((prev) => !prev)}
          className={styles.checkboxWrapper}
          classNames={{
            checkboxClassName: styles.checkboxClassName,
            checkedClassName: styles.checkedClassName,
            labelClassName: styles.labelClassName
          }}
          label="Check me"
          name="name3"
        />
        <Br />
        <Checkbox
          checked={checked2}
          size="m"
          onChange={() => setChecked2((prev) => !prev)}
          className={styles.checkboxWrapperSecond}
          classNames={{
            checkboxClassName: styles.checkboxClassNameSecond,
            checkedClassName: styles.checkedClassNameSecond,
            labelClassName: styles.labelClassNameSecond
          }}
          label="Check me"
          name="name4"
        />
      </StorySmallContent>
    </Box>
  );
};

export const CheckboxColor: Story = {
  argTypes: argTypesWithoutControl,
  render: () => <CheckboxColorStory />
};

const CheckboxViewWithLabelStory = () => {
  const [checked, setChecked] = useState(false);
  const [checked2, setChecked2] = useState(false);

  return (
    <Box className={styles.storyWrapper}>
      <StorySmallContent>
        <Checkbox
          label="Check me"
          checked={checked}
          name="name5"
          onChange={() => setChecked((prev) => !prev)}
        />
        <Br />
        <Checkbox
          label="Check me"
          checked={checked2}
          size="m"
          name="name6"
          onChange={() => setChecked2((prev) => !prev)}
        />
      </StorySmallContent>
    </Box>
  );
};

export const CheckboxViewWithLabel: Story = {
  argTypes: argTypesWithoutControl,
  render: () => <CheckboxViewWithLabelStory />
};

const CheckboxViewDisabledStory = () => {
  const [checked3, setChecked3] = useState(false);
  const [checked4, setChecked4] = useState(false);

  return (
    <Box className={styles.storyWrapper}>
      <StorySmallContent>
        <Checkbox
          label="Check me Disabled"
          checked={checked3}
          size="s"
          disabled={true}
          onChange={() => setChecked3((prev) => !prev)}
        />
        <Br />
        <Checkbox
          label="Check me Disabled"
          checked={checked4}
          size="m"
          disabled={true}
          onChange={() => setChecked4((prev) => !prev)}
        />
        <Br />
        <Checkbox
          label="Check me Disabled"
          checked={true}
          size="s"
          disabled={true}
          onChange={() => setChecked3((prev) => !prev)}
        />
        <Br />
        <Checkbox
          label="Check me Disabled"
          checked={true}
          size="m"
          disabled={true}
          onChange={() => setChecked4((prev) => !prev)}
        />
      </StorySmallContent>
    </Box>
  );
};

export const CheckboxViewDisabled: Story = {
  argTypes: argTypesWithoutControl,
  render: () => <CheckboxViewDisabledStory />
};
