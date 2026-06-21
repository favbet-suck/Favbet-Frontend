import { TitleOption } from '../../../../../../types';

type GetPlaceholderProps = {
  keepValueDisplay?: boolean;
  value?: string | number;
  titleOption?: TitleOption;
  defaultValue?: string;
};
export const getPlaceholder = ({
  keepValueDisplay,
  value = '',
  titleOption,
  defaultValue = ''
}: GetPlaceholderProps) =>
  (keepValueDisplay ? value?.toString() : titleOption?.title) || defaultValue;
