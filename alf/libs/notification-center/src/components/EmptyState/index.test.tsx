import { render, screen } from '@testing-library/react';
import { EmptyState } from './index';

jest.mock('@alf/uikit', () => ({
  EmptyState: ({
    text,
    subText,
    classNames
  }: {
    text: string;
    subText: string;
    classNames: {
      containerClassName?: string;
      textClassName?: string;
      subTextClassName?: string;
    };
  }) => (
    <div data-testid="empty-state" className={classNames?.containerClassName}>
      <div data-testid="empty-state-text" className={classNames?.textClassName}>
        {text}
      </div>
      <div
        data-testid="empty-state-subtext"
        className={classNames?.subTextClassName}
      >
        {subText}
      </div>
    </div>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

describe('EmptyState', () => {
  it('renders translated text and applies classNames', () => {
    render(
      <EmptyState
        image={<span data-testid="image" />}
        imgName="bell"
        imgSize={120}
        classNames={{
          containerClassName: 'container-class',
          textClassName: 'text-class',
          subTextClassName: 'subtext-class'
        }}
      />
    );

    expect(
      screen.getByText('web.notifications.nonotifications.1')
    ).toBeInTheDocument();
    expect(
      screen.getByText('web.notifications.nonotifications.2')
    ).toBeInTheDocument();
    expect(screen.getByTestId('empty-state')).toHaveClass('container-class');
    expect(screen.getByTestId('empty-state-text')).toHaveClass('text-class');
    expect(screen.getByTestId('empty-state-subtext')).toHaveClass(
      'subtext-class'
    );
  });
});
