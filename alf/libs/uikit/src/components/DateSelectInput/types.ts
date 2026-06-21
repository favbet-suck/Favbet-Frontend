import { ReactNode } from 'react';
import { DateTime } from 'luxon';
import { COLOR_SCHEME } from '../../constants';

export type DateSize = 'xs' | 's' | 'm';
export type DateArrowSize = 'xs' | 's' | 'm';
export type DateLabelSize = 's' | 'm';
export type DateIntentType = (typeof COLOR_SCHEME)[keyof typeof COLOR_SCHEME];

export interface DateSelectInputProps {
  onChange?: (date: DateTime | null) => void;
  name?: string;
  label?: string;
  date?: Date | DateTime | string | null;
  minDate?: Date | DateTime | string;
  maxDate?: Date | DateTime | string;
  error?: boolean;
  className?: string;
  clearErrors?: (name: string) => void;
  disabled?: boolean;
  labelClassName?: string;
  size?: DateSize;
  arrowSize?: DateArrowSize;
  labelSize?: DateLabelSize;
  intentType?: DateIntentType;
  setError?: (
    name: string,
    options: { type?: string; message?: string }
  ) => void;
  minDateMessage?: string;
  maxDateMessage?: string;
  invalidDateMessage?: string;
  'data-role'?: string;
  bottomElement?: ReactNode;
  dayPlaceholder?: string;
  monthPlaceholder?: string;
  yearPlaceholder?: string;
  hasDesktopSelect?: boolean;
}

export interface DateSelectProps {
  date?: DateTime;
  onChange: (value: DateTime | null) => void;
  minDate: DateTime;
  maxDate: DateTime;
  disabled?: boolean;
  intentType?: DateIntentType;
  size: DateSize;
  arrowSize: DateArrowSize;
  error: boolean;
  'data-role'?: string;
  dayPlaceholder?: string;
  monthPlaceholder?: string;
  yearPlaceholder?: string;
  hasDesktopSelect?: boolean;
}
