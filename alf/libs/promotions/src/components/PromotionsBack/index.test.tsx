import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useHistory } from '@namespace/router';
import { PromotionsBack } from './index';

const mockGoBack = jest.fn();
const mockPush = jest.fn();

const mockUseHistory = useHistory as unknown as jest.Mock;

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    onClick,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    'data-role'?: string;
  }) => (
    <div data-testid={dataRole ?? 'box'} data-role={dataRole} onClick={onClick}>
      {children}
    </div>
  ),
  AText: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    home: '/home'
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name }: { name: string }) => (
    <div data-testid="icon" data-name={name} />
  )
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('./index.module.css', () => ({}));

describe('PromotionsBack', () => {
  const baseProps = {
    title: '',
    className: '',
    onClick: undefined as unknown as () => void
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseHistory.mockReturnValue({
      goBack: mockGoBack,
      push: mockPush
    });

    Object.defineProperty(window, 'history', {
      value: { state: { idx: 1 } },
      writable: true
    });
  });

  it('should render default title when title is empty', () => {
    render(<PromotionsBack {...baseProps} title="" />);

    expect(screen.getByText('web.promotions.lobby.title')).toBeInTheDocument();
  });

  it('should render provided title via t()', () => {
    render(<PromotionsBack {...baseProps} title="custom.title" />);

    expect(screen.getByText('custom.title')).toBeInTheDocument();
  });

  it('should call onClick prop when provided', () => {
    const onClick = jest.fn();

    render(<PromotionsBack title="" className="" onClick={onClick} />);

    fireEvent.click(screen.getByText('web.promotions.lobby.title'));

    expect(onClick).toHaveBeenCalled();
    expect(mockGoBack).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should push home when history.state is missing', () => {
    Object.defineProperty(window, 'history', {
      value: { state: null },
      writable: true
    });

    render(<PromotionsBack {...baseProps} title="" />);

    fireEvent.click(screen.getByText('web.promotions.lobby.title'));

    expect(mockPush).toHaveBeenCalledWith('/home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('should goBack when history.state exists', () => {
    Object.defineProperty(window, 'history', {
      value: { state: { idx: 1 } },
      writable: true
    });

    render(<PromotionsBack {...baseProps} title="" />);

    fireEvent.click(screen.getByText('web.promotions.lobby.title'));

    expect(mockGoBack).toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });
});
