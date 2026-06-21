import { render, screen } from '@testing-library/react';
import Page404 from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    home: '/home'
  }),
  useOtherSettings: () => ({
    page404Config: {
      global: {
        images: {
          light: '/minio/test/404.svg',
          dark: '/minio/test/404_dark.svg'
        },
        text: '404page.pageNotFound',
        buttonText: '404page.home'
      }
    }
  })
}));

jest.mock('../../components/Page/ErrorPage', () => ({
  ErrorPage: ({ errorCode }: { errorCode: string }) => (
    <div>Error {errorCode}</div>
  )
}));

describe('Page404', () => {
  it('renders 404 page with expected error code', () => {
    render(<Page404 />);

    expect(screen.getByText('Error 404')).toBeInTheDocument();
  });
});
