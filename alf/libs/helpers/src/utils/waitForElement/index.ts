type WaitForElementOptions = {
  timeout?: number;
  checkEl?: (el: Element) => boolean;
};

export const waitForElement = (
  selector: string,
  { timeout = 2_000, checkEl }: WaitForElementOptions = {}
): Promise<Element> =>
  new Promise((resolve, reject) => {
    if (!selector) {
      reject(Error('Empty selector'));
    }

    let frame: number | undefined;

    const timer = setTimeout(() => {
      cancelAnimationFrame(frame!);
      reject(Error(['Not found', selector].join()));
    }, timeout);

    const getEl = () => {
      const el = document.querySelector(selector);

      if (el && (!checkEl || checkEl(el))) {
        clearTimeout(timer);
        resolve(el);
      } else {
        frame = requestAnimationFrame(getEl);
      }
    };

    getEl();
  });
