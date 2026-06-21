import { render } from '@testing-library/react';
import { WithdrawResult } from './index';

jest.mock('../PaymentSystemResultFormIframe', () => ({
  PaymentSystemResultFormIframe: (props: { [key: string]: unknown }) => {
    const data = {
      ...props,
      'data-testid': 'iframe-mock'
    };
    return global.mockComponent('PaymentSystemResultFormIframe')(data);
  }
}));

jest.mock('@alf/uikit', () => ({
  Iframe: (props: { [key: string]: unknown }) => (
    <div data-testid="iframe-mock" {...props} />
  )
}));

describe('payments-sw/src/common/WithdrawResult', () => {
  it('should render without props', () => {
    const { container } = render(
      <WithdrawResult
        data={{
          redirectMethod: 'none',
          apiRedirectUrl: 'url',
          response: { key: 'key' }
        }}
        setResultData={() => {}}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should call setResultData cb with null', () => {
    const mockCb = jest.fn();
    render(
      <WithdrawResult
        data={{
          redirectMethod: 'none',
          apiRedirectUrl: 'url',
          response: { key: 'key' }
        }}
        setResultData={mockCb}
      />
    );
    expect(mockCb).toHaveBeenCalledWith(null);
  });

  it('should not call setResultData cb', () => {
    const mockCb = jest.fn();
    render(
      <WithdrawResult
        data={{
          redirectMethod: 'form_iframe',
          apiRedirectUrl: 'url',
          response: { key: 'key' }
        }}
        setResultData={mockCb}
      />
    );
    expect(mockCb).not.toHaveBeenCalled();
  });

  it('should render PaymentSystemResultFormIframe when redirectMethod is "form_iframe"', () => {
    const data = {
      redirectMethod: 'form_iframe',
      apiRedirectUrl: 'mock-url',
      response: { mockData: 'data' }
    };
    const { getByTestId } = render(
      <WithdrawResult data={data} setResultData={() => {}} />
    );

    expect(getByTestId('iframe-mock')).toBeInTheDocument();
  });

  it('should render Iframe when redirectMethod is "redirect_iframe"', () => {
    const data = {
      redirectMethod: 'redirect_iframe',
      apiRedirectUrl: 'mock-url',
      response: { mockData: 'data' }
    };
    const { getByTestId } = render(
      <WithdrawResult data={data} setResultData={() => {}} />
    );

    expect(getByTestId('iframe-mock')).toBeInTheDocument();
  });

  it('should call setResultData with null when neither redirectMethod is matched', () => {
    const setResultDataMock = jest.fn();
    const data = {
      redirectMethod: 'invalid_method',
      apiRedirectUrl: 'mock-url',
      response: { mockData: 'data' }
    };
    render(<WithdrawResult data={data} setResultData={setResultDataMock} />);

    expect(setResultDataMock).toHaveBeenCalledWith(null);
  });

  describe('apiRedirectUrl', () => {
    const originalLocation = window.location;
    beforeEach(() => {
      Object.defineProperty(window, 'location', {
        value: {
          href: 'https://localhost'
        },
        writable: true
      });
    });

    afterEach(() => {
      // @ts-expect-error tests
      window.location = originalLocation;
    });

    it('redirects to apiRedirectUrl when redirectMethod is "redirect_url"', () => {
      const setResultDataMock = jest.fn();
      const data = {
        redirectMethod: 'redirect_url',
        apiRedirectUrl: 'https://example.com',
        response: { some: 'data' }
      };

      render(<WithdrawResult data={data} setResultData={setResultDataMock} />);

      expect(window.location.href).toBe(data.apiRedirectUrl);
    });

    it('should handle empty apiRedirectUrl when redirectMethod is "redirect_url"', () => {
      const setResultDataMock = jest.fn();
      const initialUrl = window.location.href;
      const data = {
        redirectMethod: 'redirect_url',
        apiRedirectUrl: '',
        response: { some: 'data' }
      };

      render(<WithdrawResult data={data} setResultData={setResultDataMock} />);

      expect(window.location.href).toBe(initialUrl);
    });
  });
});
