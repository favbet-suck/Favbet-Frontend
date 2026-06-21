type LoadSenderParams = {
  src: string;
  id: string;
  companyId?: string;
  language: string;
  auth: string | null;
};

export const loadSender = ({
  src,
  id,
  companyId,
  language: lang,
  auth
}: LoadSenderParams): Promise<void> =>
  new Promise((resolve, reject) => {
    if (!document.getElementById('senderCallback')) {
      const script = document.createElement('script');
      script.text = `window.senderCallback = () => {
        SenderWidget.init({ companyId:'${companyId}', lang:'${lang}', auth: '${auth}' });
      };`;
      script.id = 'senderCallback';
      script.defer = true;
      document.body.append(script);
    } else {
      window.SenderWidget?.restart({ companyId, lang, auth });
    }

    if (!document.getElementById(id)) {
      const script = document.createElement('script');
      script.src = src;
      script.id = id;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Sender script'));
      script.defer = true;
      document.body.append(script);
    } else {
      resolve();
    }
  });
