import { MemoryRouter } from 'react-router';
import { render, screen } from '@testing-library/react';
import { useGetActualPrefixForPath } from '@namespace/i18n/src/hooks/useGetActualPrefixForPath';
import { LangRoutes } from './index';

jest.mock('@namespace/i18n/src/hooks/useGetActualPrefixForPath', () => ({
  useGetActualPrefixForPath: jest.fn()
}));

const useGetActualPrefixForPathMock = jest.mocked(useGetActualPrefixForPath);

describe('LangRoutes', () => {
  it('renders the route with prefixed path', () => {
    useGetActualPrefixForPathMock.mockReturnValue(() => '/en');

    render(
      <MemoryRouter initialEntries={['/en/sports']}>
        <LangRoutes path="/sports" element={<div data-testid="route" />} />
      </MemoryRouter>
    );

    expect(screen.getByTestId('route')).toBeInTheDocument();
  });
});
