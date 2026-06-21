import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { MainContent } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  InfoMessage: ({ children }: { children: ReactNode }) => (
    <div data-testid="info-message">{children}</div>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      toFormat: jest.fn(),
      getDateTime: jest.fn().mockReturnThis(),
      getFormats: jest
        .fn()
        .mockReturnValue({ LIMIT_GAME_ACTIVITY_TIME: 'dd.MM.yy HH:mm' })
    },
    t: jest.fn((value) => value)
  })
}));

jest.mock('../../../SetLimitForm', () => () => (
  <div data-testid="SetLimitForm" />
));

describe('MainContent', () => {
  const showCustomFormInfo = false;
  const changeAllowedFrom = 1;
  const mainContentClassName = 'mainContentClassName';
  const onSubmit = jest.fn();

  it('should InfoMessage with web.responsiblegambling.gamingactivity.form.info key', () => {
    const { getByText } = render(
      <MainContent
        showCustomFormInfo={showCustomFormInfo}
        changeAllowedFrom={changeAllowedFrom}
        mainContentClassName={mainContentClassName}
        onSubmit={onSubmit}
      />
    );

    const infoMessage = getByText(
      'web.responsiblegambling.gamingactivity.form.info'
    );

    expect(infoMessage).toBeInTheDocument();
  });

  it('should render SetLimitForm', () => {
    const { getByTestId } = render(
      <MainContent
        showCustomFormInfo={showCustomFormInfo}
        changeAllowedFrom={changeAllowedFrom}
        mainContentClassName={mainContentClassName}
        onSubmit={onSubmit}
      />
    );

    const setLimitForm = getByTestId('SetLimitForm');

    expect(setLimitForm).toBeInTheDocument();
  });

  it('should not render gamingactivity.changingavaliability InfoMessage if changeAllowedFrom === null', () => {
    const { queryByText } = render(
      <MainContent
        showCustomFormInfo={showCustomFormInfo}
        changeAllowedFrom={null}
        mainContentClassName={mainContentClassName}
        onSubmit={onSubmit}
      />
    );

    const changinAvaliabilityInfoMessage = queryByText(
      'web.responsiblegambling.gamingactivity.changingavaliability'
    );

    expect(changinAvaliabilityInfoMessage).not.toBeInTheDocument();
  });

  it('should not render gamingactivity.changingavaliability InfoMessage if changeAllowedFrom is less then current time', () => {
    jest.spyOn(Date, 'now').mockImplementation(() => 1600000000000);
    const allowedFrom = 1500000000; // Backend send timestamp in seconds

    const { queryByText } = render(
      <MainContent
        showCustomFormInfo={showCustomFormInfo}
        changeAllowedFrom={allowedFrom}
        mainContentClassName={mainContentClassName}
        onSubmit={onSubmit}
      />
    );

    const changinAvaliabilityInfoMessage = queryByText(
      'web.responsiblegambling.gamingactivity.changingavaliability'
    );

    expect(changinAvaliabilityInfoMessage).not.toBeInTheDocument();
  });

  it('should  render gamingactivity.changingavaliability InfoMessage if changeAllowedFrom is greater then current time', () => {
    jest.spyOn(Date, 'now').mockImplementation(() => 1600000000000);
    const allowedFrom = 1700000000; // Backend send timestamp in seconds

    const { getByText } = render(
      <MainContent
        showCustomFormInfo={showCustomFormInfo}
        changeAllowedFrom={allowedFrom}
        mainContentClassName={mainContentClassName}
        onSubmit={onSubmit}
      />
    );

    const changinAvaliabilityInfoMessage = getByText(
      'web.responsiblegambling.gamingactivity.changingavaliability'
    );

    expect(changinAvaliabilityInfoMessage).toBeInTheDocument();
  });
});
