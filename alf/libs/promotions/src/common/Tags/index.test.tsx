import '@testing-library/jest-dom';

import React, { HTMLAttributes, PropsWithChildren } from 'react';
import { render } from '@testing-library/react';
import type { ATextSizeProps } from '@alf/uikit';
import Tags from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string, fallback?: string) => fallback ?? key
  })
}));

jest.mock('@alf/uikit', () => ({
  AText: ({
    children,
    ...props
  }: PropsWithChildren<HTMLAttributes<HTMLSpanElement>>) => (
    <span {...props}>{children}</span>
  ),
  Box: ({
    children,
    ...props
  }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../constants', () => ({
  PROMO_TAGS: { NEW: 'NEW' },
  DEFAULT_PROMO_TAGS: []
}));

type IconProps = {
  name: string;
  size?: string;
  color?: string;
};

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name, ...props }: IconProps & HTMLAttributes<HTMLElement>) => (
    <i {...props}>{name}</i>
  )
}));

describe('Tags component', () => {
  const promoTagsConfig = [
    {
      tagId: 'HOT',
      tagBackground: 'red',
      tagColor: 'white',
      tagFontSize: 'm' as ATextSizeProps,
      tagIcon: 'fire'
    },
    {
      tagId: 'NEW',
      tagBackground: 'blue'
    }
  ];

  const FIXED_DATE = new Date('2026-01-15T12:00:00Z');

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(FIXED_DATE);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('renders container', () => {
    render(
      <Tags
        tags={['HOT']}
        promoTagsConfig={promoTagsConfig}
        showFrom={FIXED_DATE.toISOString()}
      />
    );

    expect(
      document.querySelector('[data-role="tags-container"]')
    ).toBeInTheDocument();
  });

  it('renders a tag with icon and correct text', () => {
    render(
      <Tags
        tags={['HOT']}
        promoTagsConfig={promoTagsConfig}
        showFrom={FIXED_DATE.toISOString()}
      />
    );

    const tag = document.querySelector('[data-role="promotions-item-tag-HOT"]');

    expect(tag).toBeInTheDocument();
    expect(tag?.querySelector('[data-role="tag-icon"]')).toBeInTheDocument();
    expect(tag?.querySelector('[data-role="tag-title"]')?.textContent).toBe(
      'HOT'
    );
  });

  it('renders default styles for unknown tag', () => {
    render(
      <Tags
        tags={['UNKNOWN']}
        promoTagsConfig={[]}
        showFrom={FIXED_DATE.toISOString()}
      />
    );

    const tag = document.querySelector(
      '[data-role="promotions-item-tag-UNKNOWN"]'
    );

    expect(tag).toBeInTheDocument();
  });

  it('does not render NEW tag if more than 5 days passed', () => {
    const showFrom = new Date(
      FIXED_DATE.getTime() - 6 * 24 * 60 * 60 * 1000
    ).toISOString();

    render(
      <Tags
        tags={['NEW']}
        promoTagsConfig={promoTagsConfig}
        showFrom={showFrom}
      />
    );

    const tag = document.querySelector('[data-role="promotions-item-tag-NEW"]');

    expect(tag).toBeNull();
  });

  it('does not render NEW tag if user is tournament participant', () => {
    render(
      <Tags
        tags={['NEW']}
        promoTagsConfig={promoTagsConfig}
        showFrom={FIXED_DATE.toISOString()}
        isTournamentParticipant={true}
      />
    );

    const tag = document.querySelector('[data-role="promotions-item-tag-NEW"]');

    expect(tag).toBeNull();
  });

  it('renders NEW tag if within 5 days and not participant', () => {
    const showFrom = new Date(
      FIXED_DATE.getTime() - 2 * 24 * 60 * 60 * 1000
    ).toISOString();

    render(
      <Tags
        tags={['NEW']}
        promoTagsConfig={promoTagsConfig}
        showFrom={showFrom}
      />
    );

    const tag = document.querySelector('[data-role="promotions-item-tag-NEW"]');

    expect(tag).toBeInTheDocument();
  });
});
