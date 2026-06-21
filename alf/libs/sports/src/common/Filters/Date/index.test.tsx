import { render } from '@testing-library/react';
import Date from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getFormats: jest.fn().mockReturnValue({
        DATE_FORMATS_TYPES: {
          API: 'API'
        }
      }),
      getDateTime: jest.fn(() => ({
        plus: jest.fn().mockReturnValue({
          toFormat: jest.fn()
        }),
        toFormat: jest.fn(),
        startOf: jest.fn(() => ({
          toFormat: jest.fn(),
          plus: jest.fn(() => ({
            toISODate: jest.fn(),
            toFormat: jest.fn()
          }))
        }))
      }))
    }
  }),
  DATE_FORMATS_TYPES: {
    API: 'API'
  }
}));

describe('libs/sports/src/common/filters/date', () => {
  it('should render "date-filter-container"', () => {
    const { container } = render(
      <Date
        filterConfig={{
          days: [1],
          hours: [1]
        }}
        filterValue={{ filterByDate: 'test' }}
        onSetFilter={() => {}}
        isShowAll={true}
        isShowStartingSoon={true}
        isShowNextMorning={true}
        data-role="test"
      />
    );

    const result = container.querySelector(
      '[data-role="date-filter-container"]'
    );

    expect(result).toBeInTheDocument();
  });
});
