import { kwizBot } from './kwizBot';

describe('kwizBot', () => {
  const originalKwEvent = window.kw_event;

  beforeEach(() => {
    document.body.innerHTML = '';
    window.kw_event = jest.fn();
  });

  afterEach(() => {
    window.kw_event = originalKwEvent;
  });

  it('opens chat and removes show class when widget is closed', () => {
    const widget = document.createElement('div');
    widget.id = 'kwizbot_widget';
    document.body.appendChild(widget);

    kwizBot().openChat();

    expect(widget.classList.contains('show')).toEqual(true);
    expect(window.kw_event).toHaveBeenCalledWith('openchat', 1);

    widget.dispatchEvent(new MouseEvent('click'));
    expect(widget.classList.contains('show')).toEqual(false);
  });

  it('keeps widget open when launcher is opened', () => {
    const widget = document.createElement('div');
    widget.id = 'kwizbot_widget';
    const launcher = document.createElement('div');
    launcher.className = 'sc-launcher sc-launcher--opened';
    widget.appendChild(launcher);
    document.body.appendChild(widget);

    kwizBot().openChat();

    widget.dispatchEvent(new MouseEvent('click'));
    expect(widget.classList.contains('show')).toEqual(true);
  });

  it('does nothing when widget element is missing', () => {
    kwizBot().openChat();

    expect(window.kw_event).not.toHaveBeenCalled();
  });

  it('does nothing when kw_event is missing', () => {
    const widget = document.createElement('div');
    widget.id = 'kwizbot_widget';
    document.body.appendChild(widget);
    window.kw_event = undefined;

    kwizBot().openChat();

    expect(widget.classList.contains('show')).toEqual(false);
  });

  it('changes title via kw_event', () => {
    kwizBot().changeTitle('Hello');

    expect(window.kw_event).toHaveBeenCalledWith('command', { title: 'Hello' });
  });

  it('changes subtitle via kw_event', () => {
    kwizBot().changeSubtitle('Welcome');

    expect(window.kw_event).toHaveBeenCalledWith('command', {
      subtitle: 'Welcome'
    });
  });

  it('does nothing when kw_event is missing for title and subtitle', () => {
    window.kw_event = undefined;

    expect(() => kwizBot().changeTitle('Hello')).not.toThrow();
    expect(() => kwizBot().changeSubtitle('Welcome')).not.toThrow();
  });
});
