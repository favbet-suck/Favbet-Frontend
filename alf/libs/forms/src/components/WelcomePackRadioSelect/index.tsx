import { useSiteSettings } from '@namespace/cms';
import RadioGroup from '../../common/RadioGroup';
import { WelcomePackItemLabel } from './components/WelcomePackItemLabel';

import styles from './index.module.css';

type WelcomePack = {
  welcomePackId: number;
  type: string;
  image: string;
  webNameKey: string;
  snippetByAffiliateId: {
    affid: string[];
    snippet: string;
  }[];
  defaultSnippet: string;
};

type WelcomePackRadioSelectProps = {
  name: string;
  'data-role'?: string;
  SnippetComponent?: React.ComponentType<{ snippetId: string }>;
  affiliateId: string;
  gap?: string;
  size?: 's' | 'm';
  wrapperClassName?: string;
  isEnableWelcomePack?: boolean;
};

export const WelcomePackRadioSelect = ({
  name,
  'data-role': dataRole,
  SnippetComponent,
  affiliateId,
  gap = 's',
  size = 'm',
  wrapperClassName = '',
  isEnableWelcomePack = true
}: WelcomePackRadioSelectProps) => {
  const {
    welcomePacks = []
  }: {
    welcomePacks?: WelcomePack[];
  } = useSiteSettings();

  if (!isEnableWelcomePack || !welcomePacks.length) {
    return null;
  }

  return (
    <RadioGroup
      name={name}
      elements={welcomePacks.map(({ welcomePackId, ...rest }) => ({
        value: String(welcomePackId),
        label: (
          <WelcomePackItemLabel
            data={rest}
            SnippetComponent={SnippetComponent}
            affiliateId={affiliateId}
          />
        )
      }))}
      size={size}
      gap={gap}
      direction="column"
      classNames={{
        wrapperClassName,
        labelClassName: styles.label,
        labelTextClassName: styles.labelText,
        activeLabelClassName: styles.activeLabel
      }}
      data-role={dataRole}
    />
  );
};
