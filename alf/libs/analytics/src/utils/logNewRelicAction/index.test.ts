import { logNewRelicAction } from './index';

const mockNewrelicAddPageAction = jest.fn();
const mockNewrelicAddPageActionError = () => {
  throw new TypeError();
};

const spy = jest.spyOn(console, 'error').mockImplementation();

describe('callGtmEvent', () => {
  it('check called callGtmEvent', () => {
    window.newrelic = {
      addPageAction: mockNewrelicAddPageAction
    };
    logNewRelicAction('actionName', {});
    expect(mockNewrelicAddPageAction).toHaveBeenCalledTimes(1);
  });

  it('check catch, called console', () => {
    window.newrelic = {
      addPageAction: mockNewrelicAddPageActionError
    };
    logNewRelicAction('actionName', {});
    expect(spy).toHaveBeenLastCalledWith('newrelic addPageAction exception');
  });

  it('check else', () => {
    window.newrelic = undefined;
    logNewRelicAction('actionName', {});
    expect(spy).toHaveBeenLastCalledWith('no newrelic in window');
  });
});
