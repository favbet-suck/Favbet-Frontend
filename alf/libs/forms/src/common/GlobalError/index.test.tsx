import React from 'react';
import { useFormContext } from 'react-hook-form';
import { render } from '@testing-library/react';
import { useGetThemeConfig } from '@namespace/themes';
import { FORM_ERRORS_TYPES } from '../../constants';
import getFormError from '../../utils/getFormError';
import GlobalError from './index';

const mockUseFormContext = useFormContext as jest.MockedFunction<
  typeof useFormContext
>;
const mockUseGetThemeConfig = useGetThemeConfig as jest.MockedFunction<
  typeof useGetThemeConfig
>;
const mockGetFormError = getFormError as jest.MockedFunction<
  typeof getFormError
>;

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn(),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line no-unused-vars
  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  AlertNotification: () => <div data-testid="AlertNotification" />
}));

jest.mock('../../utils/getFormError');

describe('GlobalError', () => {
  const mockClearErrors = jest.fn();
  const mockGetValues = jest.fn();
  const errors = { GLOBAL_ERROR: { message: 'Test Error' } };

  beforeEach(() => {
    mockUseFormContext.mockReturnValue({
      clearErrors: mockClearErrors,
      getValues: mockGetValues,
      formState: { errors }
    } as unknown as ReturnType<typeof useFormContext>);

    mockUseGetThemeConfig.mockReturnValue({
      isNeedDefaultMargin: false
    });

    mockGetFormError.mockReturnValue(
      true as unknown as ReturnType<typeof getFormError>
    );
  });

  it('should call "clearErrors" with right params for truthy "clearOnlyGlobalError"', () => {
    jest
      .spyOn(React, 'useState')
      .mockImplementation(
        () =>
          [true, jest.fn()] as [
            unknown,
            React.Dispatch<React.SetStateAction<unknown>>
          ]
      );

    mockGetFormError.mockReturnValueOnce(
      true as unknown as ReturnType<typeof getFormError>
    );

    render(<GlobalError clearOnlyGlobalError={true} />);

    const expected = FORM_ERRORS_TYPES.GLOBAL_ERROR;

    expect(mockClearErrors).toHaveBeenCalledWith(expected);
  });

  it('should call "clearErrors" with right params for falsy "clearOnlyGlobalError"', () => {
    jest
      .spyOn(React, 'useState')
      .mockImplementation(
        () =>
          [true, jest.fn()] as [
            unknown,
            React.Dispatch<React.SetStateAction<unknown>>
          ]
      );

    mockGetFormError.mockReturnValueOnce(
      true as unknown as ReturnType<typeof getFormError>
    );

    render(<GlobalError clearOnlyGlobalError={false} />);

    const expected = undefined;

    expect(mockClearErrors).toHaveBeenCalledWith(expected);
  });

  it('should not render when there is no global error', () => {
    mockGetFormError.mockReturnValueOnce(
      false as unknown as ReturnType<typeof getFormError>
    );

    const { queryByTestId } = render(
      <GlobalError classNames={{ wrapper: 'test-class' }} />
    );

    const alert = queryByTestId('AlertNotification');

    expect(alert).not.toBeInTheDocument();
  });

  it('should render global error message', () => {
    const { getByTestId } = render(<GlobalError />);

    const alert = getByTestId('AlertNotification');

    expect(alert).toBeInTheDocument();
  });

  it('adds wrapper class name when classNames includes wrapper property', () => {
    const { container } = render(
      <GlobalError classNames={{ wrapper: 'wrapperClass' }} />
    );

    expect(container).toMatchSnapshot();
  });

  it('does not add wrapper class name when classNames does not include wrapper property', () => {
    const { container } = render(<GlobalError classNames={{}} />);

    expect(container).toMatchSnapshot();
  });
});
