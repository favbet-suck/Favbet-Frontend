import React, { PropsWithChildren } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { BannerImage } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: PropsWithChildren<Record<string, unknown>>) => (
    <div {...props}>{children}</div>
  ),
  AText: ({
    children,
    ...props
  }: PropsWithChildren<Record<string, unknown>>) => (
    <span {...props}>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (k: string) => k
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: Record<string, unknown>) => (
    <div data-testid="icon" {...props} />
  )
}));

jest.mock('@namespace/common', () => ({
  ResponsiveImage: ({
    src,
    onError,
    alt,
    ...props
  }: {
    src: string;
    onError?: () => void;
    alt?: string;
  } & Record<string, unknown>) => (
    <img
      src={src}
      alt={alt ?? ''}
      onError={onError}
      data-testid="responsive-image"
      {...props}
    />
  )
}));

describe('BannerImage', () => {
  beforeEach(() => {
    useDeviceStore.setState({ isMobile: false });
  });

  it('renders promo image', () => {
    render(
      <BannerImage
        isTournamentYouAreLabelInShown={false}
        promoImage="promo.png"
        defaultPromoImage="default.png"
      />
    );

    expect(screen.getByTestId('responsive-image')).toHaveAttribute(
      'src',
      'promo.png'
    );
  });

  it('shows "you are in" label when enabled', () => {
    render(
      <BannerImage
        isTournamentYouAreLabelInShown={true}
        promoImage="promo.png"
        defaultPromoImage="default.png"
      />
    );

    expect(screen.getByText('web.promo.tag.youAreIn')).toBeInTheDocument();
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('does not show label when disabled', () => {
    render(
      <BannerImage
        isTournamentYouAreLabelInShown={false}
        promoImage="promo.png"
        defaultPromoImage="default.png"
      />
    );

    expect(
      screen.queryByText('web.promo.tag.youAreIn')
    ).not.toBeInTheDocument();
  });

  it('falls back to default image on error', async () => {
    render(
      <BannerImage
        isTournamentYouAreLabelInShown={false}
        promoImage="promo.png"
        defaultPromoImage="default.png"
      />
    );

    fireEvent.error(screen.getByTestId('responsive-image'));

    await waitFor(() => {
      expect(screen.getByTestId('responsive-image')).toHaveAttribute(
        'src',
        'default.png'
      );
    });
  });

  it('renders correctly on mobile', () => {
    useDeviceStore.setState({ isMobile: true });

    render(
      <BannerImage
        isTournamentYouAreLabelInShown={true}
        promoImage="promo.png"
        defaultPromoImage="default.png"
      />
    );

    expect(screen.getByText('web.promo.tag.youAreIn')).toBeInTheDocument();
  });
});
