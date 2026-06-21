import { render } from '@testing-library/react';
import { password } from '@alf/validators';
import { getRuleDisplayState } from './utils/getRuleDisplayState';
import RulesList from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./utils/getRuleDisplayState', () => ({
  getRuleDisplayState: jest.fn()
}));

const mockGetRuleDisplayState = getRuleDisplayState as jest.Mock;

describe('RulesList', () => {
  beforeEach(() => {
    mockGetRuleDisplayState.mockReturnValue({
      ruleState: 'default',
      shouldDisplay: true
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render without error', () => {
    const rulesList = [{ label: 'lessMore', rules: 'lessMore' }];
    const { container } = render(
      <RulesList ruleList={rulesList} value="abc" />
    );

    expect(container).toMatchSnapshot();
  });

  it('should call getRuleDisplayState', () => {
    const rulesList = [{ label: 'testRule', rules: 'lessMore' }];
    render(<RulesList ruleList={rulesList} value="abc" />);

    expect(mockGetRuleDisplayState).toHaveBeenCalledTimes(1);
  });

  it('renders rule when shouldDisplay=true', () => {
    mockGetRuleDisplayState.mockReturnValueOnce({
      ruleState: 'error',
      shouldDisplay: true
    });

    const rulesList = [
      { label: 'web.passwordvalidation.hint1', rules: 'lessMore' }
    ];

    const { getByText } = render(
      <RulesList ruleList={rulesList} value="abc" />
    );

    expect(getByText('web.passwordvalidation.hint1')).toBeInTheDocument();
  });

  it('should not render rule when shouldDisplay=false', () => {
    mockGetRuleDisplayState.mockReturnValueOnce({
      ruleState: 'error',
      shouldDisplay: false
    });

    const rulesList = [
      {
        label: 'web.passwordvalidation.hint5',
        rules: password.passwordAllowedSymbols
      }
    ];

    const { queryByText } = render(
      <RulesList ruleList={rulesList} value="abc" />
    );

    expect(queryByText('web.passwordvalidation.hint5')).not.toBeInTheDocument();
  });

  it('should render passwordAllowedSymbols rule when shouldDisplay=true', () => {
    mockGetRuleDisplayState.mockReturnValueOnce({
      ruleState: 'error',
      shouldDisplay: true
    });

    const rulesList = [
      {
        label: 'web.passwordvalidation.hint5',
        rules: password.passwordAllowedSymbols
      }
    ];

    const { getByText } = render(
      <RulesList ruleList={rulesList} value="password" />
    );

    expect(getByText('web.passwordvalidation.hint5')).toBeInTheDocument();
  });

  it('should pass correct params to getRuleDisplayState', () => {
    const rulesList = [{ label: 'ruleX', rules: 'lessMore' }];
    render(
      <RulesList ruleList={rulesList} value="12345" withErrorType={true} />
    );

    expect(mockGetRuleDisplayState).toHaveBeenCalledWith({
      rule: rulesList[0],
      value: '12345',
      withError: true
    });
  });
});
