type KwizBotWidget = {
  openChat: () => void;
  changeTitle: (title: string) => void;
  changeSubtitle: (subtitle: string) => void;
};

type KwEvent = (
  eventName: string,
  payload: number | { title?: string; subtitle?: string }
) => void;

const getKwEvent = (): KwEvent | null =>
  typeof window.kw_event === 'function' ? window.kw_event : null;

export const kwizBot = (): KwizBotWidget => ({
  openChat() {
    const widgetElement = document.getElementById('kwizbot_widget');
    const kwEvent = getKwEvent();

    if (!widgetElement || !kwEvent) {
      return;
    }

    const handleClick = () => {
      const launcher = widgetElement.querySelector('.sc-launcher');
      const isClosed = !launcher?.classList.contains('sc-launcher--opened');

      if (isClosed) {
        widgetElement.removeEventListener('click', handleClick);
        widgetElement.classList.remove('show');
      }
    };

    widgetElement.classList.add('show');
    widgetElement.addEventListener('click', handleClick);

    kwEvent('openchat', 1);
  },

  changeTitle(title: string) {
    const kwEvent = getKwEvent();

    if (!kwEvent) {
      return;
    }

    kwEvent('command', { title });
  },

  changeSubtitle(subtitle: string) {
    const kwEvent = getKwEvent();

    if (!kwEvent) {
      return;
    }

    kwEvent('command', { subtitle });
  }
});
