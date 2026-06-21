import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { ModalDialog } from './index';

const argTypes = {
  title: {
    control: 'text',
    description: 'The title of the modal dialog'
  },
  children: {
    control: 'text',
    description: 'The content of the modal dialog'
  },
  onAccept: {
    action: 'onAccept',
    description: 'Callback when accept button is clicked'
  },
  onBlur: {
    action: 'onBlur',
    description: 'Callback when clicking outside the modal'
  },
  intentAccept: {
    control: 'select',
    options: ['primary', 'secondary', 'tertiary', 'quaternary', 'quinary'],
    description: 'Intent style for accept button'
  },
  actionTypeAccept: {
    control: 'select',
    options: ['color1', 'color2', 'color3', 'color4', 'color5'],
    description: 'Action type for accept button'
  },
  intentCancel: {
    control: 'select',
    options: ['primary', 'secondary', 'tertiary', 'quaternary', 'quinary'],
    description: 'Intent style for cancel button'
  },
  actionTypeCancel: {
    control: 'select',
    options: ['color1', 'color2', 'color3', 'color4', 'color5'],
    description: 'Action type for cancel button'
  },
  acceptTitle: {
    control: 'text',
    description: 'Text for accept button'
  },
  onCancel: {
    action: 'onCancel',
    description: 'Callback when cancel button is clicked'
  },
  closeTitle: {
    control: 'text',
    description: 'Text for cancel button'
  },
  classNames: {
    control: false,
    description: 'Custom class names for styling'
  },
  modalDialogClassNames: {
    control: 'text',
    description: 'Custom class name for modal dialog'
  },
  modalDialogContentClassName: {
    control: 'text',
    description: 'Custom class name for modal dialog content'
  },
  customButton: {
    control: false
  }
} as const;

const argTypesWithoutControl = {
  title: { ...argTypes.title, control: false },
  children: { ...argTypes.children, control: false },
  onAccept: { ...argTypes.onAccept, control: false },
  onBlur: { ...argTypes.onBlur, control: false },
  intentAccept: { ...argTypes.intentAccept, control: false },
  actionTypeAccept: { ...argTypes.actionTypeAccept, control: false },
  intentCancel: { ...argTypes.intentCancel, control: false },
  actionTypeCancel: { ...argTypes.actionTypeCancel, control: false },
  acceptTitle: { ...argTypes.acceptTitle, control: false },
  onCancel: { ...argTypes.onCancel, control: false },
  closeTitle: { ...argTypes.closeTitle, control: false },
  classNames: { ...argTypes.classNames, control: false },
  modalDialogClassNames: { ...argTypes.modalDialogClassNames, control: false },
  modalDialogContentClassName: {
    ...argTypes.modalDialogContentClassName,
    control: false
  }
} as const;

const meta: Meta<typeof ModalDialog> = {
  title: 'Design System 2.0 / ModalDialog',
  component: ModalDialog,
  tags: ['autodocs'],
  parameters: {
    controls: {
      expanded: true
    }
  },
  argTypes
};

export default meta;
type Story = StoryObj<typeof ModalDialog>;

export const Default: Story = {
  args: {
    title: 'Modal Dialog',
    children: 'This is the modal dialog content',
    acceptTitle: 'Accept',
    closeTitle: 'Cancel',
    intentAccept: 'primary',
    actionTypeAccept: 'color1',
    intentCancel: 'quaternary',
    actionTypeCancel: 'color4'
  },
  name: 'ModalDialog'
};

export const WithoutButtons: Story = {
  argTypes: argTypesWithoutControl,
  args: {
    title: 'Information',
    children: 'This modal has no buttons'
  }
};

export const CustomStyling: Story = {
  argTypes: argTypesWithoutControl,
  args: {
    title: 'Custom Styled Modal',
    children: 'This modal has custom styling',
    acceptTitle: 'Accept',
    closeTitle: 'Cancel',
    modalDialogClassNames: 'custom-modal',
    modalDialogContentClassName: 'custom-content',
    classNames: {
      wrapperClass: 'custom-wrapper',
      contentClass: 'custom-content'
    }
  }
};

export const WithCustomButton: Story = {
  argTypes: argTypesWithoutControl,
  args: {
    title: 'Custom Button Modal',
    children: 'This modal has a custom button',
    acceptTitle: 'Accept',
    closeTitle: 'Cancel',
    customButton: <button>Custom Action</button>
  }
};
