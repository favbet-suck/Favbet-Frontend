import {
  createInitParams,
  injectCustomWidgetStyle,
  injectWidgetElement
} from './script-injector';

describe('createInitParams', () => {
  const paramsFromConfig = {
    language: 'en',
    title: 'Welcome',
    subtitle: 'Start chatting',
    additionalParams: { foo: 'bar' },
    botId: '12345',
    v2Value: true,
    colors: { primary: '#fff' },
    titleImageUrl: 'https://example.com/title.png',
    botAvatarImageUrl: 'https://example.com/bot.png',
    recognizeUserMeta: true
  };

  it('sets language_code correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.language_code).toEqual('en');
  });

  it('sets bot_id correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.bot_id).toEqual('12345');
  });

  it('sets params_from_site correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.params_from_site).toEqual({ foo: 'bar' });
  });

  it('sets title correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.title).toEqual('Welcome');
  });

  it('sets subtitle correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.subtitle).toEqual('Start chatting');
  });

  it('sets colors correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.colors).toEqual({ primary: '#fff' });
  });

  it('sets titleImageUrl correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.titleImageUrl).toEqual('https://example.com/title.png');
  });

  it('sets botAvatarImageUrl correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.botAvatarImageUrl).toEqual('https://example.com/bot.png');
  });

  it('sets open_on_msg to false by default', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.open_on_msg).toEqual(false);
  });

  it('sets btn_restart_enabled to false by default', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.btn_restart_enabled).toEqual(false);
  });

  it('sets recognize_user_meta correctly when true', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.recognize_user_meta).toEqual(true);
  });

  it('sets recognize_user_meta to false by default', () => {
    const input = { ...paramsFromConfig, recognizeUserMeta: undefined };
    const result = createInitParams(input);

    expect(result.recognize_user_meta).toEqual(false);
  });

  it('sets v2_value correctly', () => {
    const result = createInitParams(paramsFromConfig);

    expect(result.v2_value).toEqual(true);
  });

  it('filters VIP_client_group to [] when no statuses match allowed list', () => {
    const user = {
      id: '123',
      isVipUser: true,
      vipStatus: ['VIP Casino']
    };
    const allowedVipClientGroups = ['VIP Bets'];

    const vipClientGroup = user.vipStatus.filter((s) =>
      allowedVipClientGroups.includes(s)
    );

    const result = createInitParams({
      additionalParams: {
        casino_id: user.id,
        isVIP: user.isVipUser,
        VIP_client_group: vipClientGroup.length ? vipClientGroup : undefined
      }
    });

    expect(result.params_from_site.VIP_client_group).toBeUndefined();
  });

  it('sets VIP_client_group to undefined when no statuses match allowed list', () => {
    const user = {
      id: '123',
      isVipUser: true,
      vipStatus: ['VIP Casino']
    };
    const allowedVipClientGroups = ['VIP Bets'];

    const vipClientGroup = user.vipStatus.filter((s) =>
      allowedVipClientGroups.includes(s)
    );

    const result = createInitParams({
      additionalParams: {
        casino_id: user.id,
        isVIP: user.isVipUser,
        VIP_client_group: vipClientGroup.length ? vipClientGroup : undefined
      }
    });

    expect(result.params_from_site.VIP_client_group).toBeUndefined();
  });

  it('sets VIP_client_group to matched list when statuses match allowed list', () => {
    const user = {
      id: '123',
      isVipUser: true,
      vipStatus: ['VIP Casino', 'VIP Bets']
    };
    const allowedVipClientGroups = ['VIP Bets', 'VIP Casino', 'VIP Other'];

    const vipClientGroup = user.vipStatus.filter((s) =>
      allowedVipClientGroups.includes(s)
    );

    const result = createInitParams({
      additionalParams: {
        casino_id: user.id,
        isVIP: user.isVipUser,
        VIP_client_group: vipClientGroup.length ? vipClientGroup : undefined
      }
    });

    expect(result.params_from_site.VIP_client_group).toEqual([
      'VIP Casino',
      'VIP Bets'
    ]);
  });
});

describe('injectCustomWidgetStyle', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('adds a style element with the correct data-name', () => {
    injectCustomWidgetStyle({ alwaysLTR: false, isRoundedTitleImage: true });

    const style = document.querySelector(
      '[data-name="js-kwizbot-custom-style"]'
    );
    expect(style).not.toBeNull();
    expect(style?.tagName).toEqual('STYLE');
  });

  it('inserts correct CSS content', () => {
    injectCustomWidgetStyle({ alwaysLTR: false, isRoundedTitleImage: true });

    const style = document.querySelector(
      '[data-name="js-kwizbot-custom-style"]'
    );

    expect(style?.textContent).toContain('display: none!important');
    expect(style?.textContent).toContain('border-radius: 0');
  });

  it('does not add duplicate style tags if one already exists', () => {
    injectCustomWidgetStyle({ alwaysLTR: false, isRoundedTitleImage: true });
    injectCustomWidgetStyle({ alwaysLTR: false, isRoundedTitleImage: true });

    const styles = document.querySelectorAll(
      '[data-name="js-kwizbot-custom-style"]'
    );

    expect(styles.length).toEqual(1);
  });
});

describe('injectWidgetElement', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('should inject a div with id "kwizbot_widget" if it does not exist', () => {
    injectWidgetElement();
    const exists = !!document.getElementById('kwizbot_widget');

    expect(exists).toEqual(true);
  });

  it('should append widget to document.body when isNativeApp is false', () => {
    injectWidgetElement(false);
    const widget = document.body.querySelector('#kwizbot_widget');

    expect(widget?.parentElement).toBe(document.body);
  });

  it('should inject widget into native app container if isNativeApp is true', () => {
    const nativeAppContainer = document.createElement('div');
    nativeAppContainer.id = 'kwizbot-native-app';
    document.body.appendChild(nativeAppContainer);

    injectWidgetElement(true);

    const widget = nativeAppContainer.querySelector('#kwizbot_widget');

    expect(widget).not.toBeNull();
  });

  it('should append widget to document.body when isNativeApp is false', () => {
    injectWidgetElement(false);
    const widget = document.body.querySelector('#kwizbot_widget');
    expect(widget).not.toBeNull();
    expect(widget?.parentElement).toBe(document.body);
  });

  it('should inject a div element (not span, etc)', () => {
    injectWidgetElement();
    const tag = document.getElementById('kwizbot_widget')?.tagName;

    expect(tag).toEqual('DIV');
  });

  it('should not inject another widget if one already exists', () => {
    const existing = document.createElement('div');
    existing.id = 'kwizbot_widget';
    document.body.appendChild(existing);

    injectWidgetElement();

    const count = document.querySelectorAll('#kwizbot_widget').length;

    expect(count).toEqual(1);
  });
});
