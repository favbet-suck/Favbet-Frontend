import logNewRelicError from './index';

const mockNewrelicNotice = jest.fn();
const mockNewrelicNoticeError = () => {
  throw new TypeError();
};

const spy = jest.spyOn(console, 'error').mockImplementation();

describe('logNewRelicError', () => {
  afterEach(() => {
    jest.clearAllMocks();
    delete window.newrelic;
  });

  it('calls noticeError when newrelic is available', () => {
    window.newrelic = {
      noticeError: mockNewrelicNotice
    };
    logNewRelicError('error', 'name', {});
    expect(mockNewrelicNotice).toHaveBeenCalledTimes(1);
  });

  it('catches error and calls console.error', () => {
    window.newrelic = {
      noticeError: mockNewrelicNoticeError
    };
    logNewRelicError('error', 'name', {});
    expect(spy).toHaveBeenCalledWith('newrelic noticeError exception');
  });

  it('logs to console when newrelic is undefined', () => {
    window.newrelic = undefined;
    logNewRelicError('error', 'name', {});
    expect(spy).toHaveBeenCalledWith('no newrelic in window');
  });
});
