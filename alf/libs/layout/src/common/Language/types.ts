export type LanguageClassNames = {
  wrapper?: string;
  containerClass?: string;
  triggerContent?: string;
  triggerContentClass?: string;
  triggerContentTitle?: string;
  triggerContentTitleClass?: string;
  arrowColor?: string;
  contentClass?: string;
  contentClassName?: string;
  flagIconClass?: string;
  additionalMobileSelectStyleClass?: string;
  customSelectContentStyle?: string;
  contentTitle?: string;
  additionalSelectContentStyleClass?: string;
  additionSelectTitleStyleClass?: string;
  additionSelectOptionStyleActiveClass?: string;
  additionSelectOptionStyleClass?: string;
};

export type LanguageProps = {
  id: string;
  isFooter: boolean;
  isHeader: boolean;
  hasAdditionalHeaderColor: boolean;
  classNames: LanguageClassNames;
  isCustomFooter: boolean;
  isCustomLanguageSelect: boolean;
  title: string;
  hasDesktopSelect: boolean;
  isOpenExternal: boolean;
};

export type LanguageSelectProps = {
  classNames?: LanguageClassNames;
  isFooter?: boolean;
  isHeader?: boolean;
  isCustomFooter?: boolean;
  isOpenExternal?: boolean;
  id: string;
  title: string;
  arrowSize: 'xs' | 's' | 'm';
  isCustomLanguageSelect?: boolean;
  selectSize?: 'xs' | 's' | 'm';
  'data-role'?: string;
  hasDesktopSelect?: boolean;
  hasCheck?: boolean;
  iconDropDownName?: string;
};

export type LanguageOption = {
  value: string | number | null;
};

export type FlagProps = {
  size?: 's' | 'm' | 'l';
  iso?: string;
  className?: string;
  'data-role'?: string;
};
