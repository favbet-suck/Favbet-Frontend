import { lazy } from 'react';
//  Use loadableComponent when you need to display an icon on the SSR side
import loadableComponent from '@loadable/component';

export default {
  /* CasinoUA/UA13 */

  'icons/general/arrow-right': lazy(() => import('./icons/arrow-right.svg')),
  'icons/casino_ua/envelope': lazy(() => import('./icons/envelope.svg')),
  'icons/general/lock': loadableComponent(() => import('./icons/lock.svg')),
  'icons/general/chatbubble': loadableComponent(
    () => import('./icons/chatbubble.svg')
  ),
  'icons/general/telegram': loadableComponent(
    () => import('./icons/telegram.svg')
  ),
  'icons/general/eye': lazy(() => import('./icons/eye.svg')),
  'icons/general/no_preview': lazy(() => import('./icons/no_preview.svg')),
  'icons/general/user': lazy(() => import('./icons/user.svg')),
  'icons/general/id': lazy(() => import('./icons/id.svg')),
  'icons/general/wallet': lazy(() => import('./icons/wallet.svg')),
  'icons/general/right_s': lazy(() => import('./icons/right_s.svg')),
  'icons/general/left_s': lazy(() => import('./icons/left_s.svg')),
  'icons/general/down_s': lazy(() => import('./icons/down_s.svg')),
  'icons/general/state/start-on': lazy(() => import('./icons/start-on.svg')),
  'icons/general/state/start-off': lazy(() => import('./icons/start-off.svg')),
  'icons/general/arrow_right_2': lazy(
    () => import('./icons/CasinoUAArrowRight2.svg')
  ),
  'icons/general/rocket': lazy(() => import('./icons/rocket.svg')),
  'icons/general/search': lazy(() => import('./icons/search.svg')),
  'icons/general/close': loadableComponent(() => import('./icons/close.svg')),
  'icons/general/state/favorite-on': lazy(
    () => import('./icons/favorite-on.svg')
  ),
  'icons/general/state/favorite-off': lazy(
    () => import('./icons/favorite-off.svg')
  ),
  'icons/general/nav/back': lazy(() => import('./icons/left.svg')),
  'icons/general/money': lazy(() => import('./icons/money.svg')),
  'icons/general/down': lazy(() => import('./icons/down.svg')),
  'icons/general/up': lazy(() => import('./icons/up.svg')),
  'icons/general/right': lazy(() => import('./icons/right.svg')),
  'icons/general/nav/dropdown_down': loadableComponent(
    () => import('./icons/down.svg')
  ),
  'icons/general/plus': lazy(() => import('./icons/plus.svg')),
  'icons/general/minus': lazy(() => import('./icons/minus.svg')),
  'icons/general/credit_card': lazy(() => import('./icons/credit_card.svg')),
  'icons/general/add': lazy(() => import('./icons/add.svg')),
  'icons/general/state/info2': lazy(() => import('./icons/info.svg')),
  'icons/user_menu/balance': lazy(
    () => import('./icons/user_menu/balance.svg')
  ),
  'icons/user_menu/bets': lazy(() => import('./icons/user_menu/bets.svg')),
  'icons/user_menu/bonuses': lazy(
    () => import('./icons/user_menu/bonuses.svg')
  ),
  'icons/user_menu/exit_ic': lazy(
    () => import('./icons/user_menu/log-out.svg')
  ),
  'icons/user_menu/messages': lazy(
    () => import('./icons/user_menu/messages.svg')
  ),
  'icons/user_menu/profile_desktop': lazy(
    () => import('./icons/user_menu/profile_desktop.svg')
  ),
  'icons/user_menu/safety': lazy(() => import('./icons/user_menu/safety.svg')),
  'icons/user_menu/vip': lazy(
    () => import('./icons/user_menu/userMenuVIP.svg')
  ),
  'icons/user_menu/responsible': lazy(
    () => import('./icons/user_menu/responsible.svg')
  ),
  'icons/general/mail': loadableComponent(() => import('./icons/mail.svg')),
  'icons/general/phone': lazy(() => import('./icons/phone.svg')),
  'icons/general/bonuses': lazy(() => import('./icons/bonuses.svg')),
  'icons/general/bonuses2': loadableComponent(
    () => import('./icons/bonuses2.svg')
  ),
  'icons/general/bonusesCheckbox': lazy(
    () => import('./icons/bonusesCheckbox.svg')
  ),
  'icons/general/state/info': lazy(() => import('./icons/info-filled.svg')),
  'icons/casino_ua/envelope2': lazy(() => import('./icons/envelope2.svg')),
  'icons/general/wechat': lazy(() => import('./icons/wechat.svg')),
  'icons/general/state/success': lazy(
    () => import('./icons/state/success.svg')
  ),
  'icons/general/state/canceled': lazy(() => import('./icons/state/error.svg')),
  'icons/general/state/in-process': lazy(
    () => import('./icons/state/indefinite.svg')
  ),
  'icons/general/state/cashout': lazy(() => import('./icons/state/refund.svg')),
  'icons/general/item/clock-bets': lazy(() => import('./icons/clock-bets.svg')),
  'icons/casino_ua/error2': lazy(() => import('./icons/error2.svg')),
  'icons/general/action/close': lazy(
    () => import('./icons/general/action/close.svg')
  ),
  'icons/general/action/delete': lazy(
    () => import('./icons/general/action/delete.svg')
  ),
  'icons/general/action/edit': lazy(
    () => import('./icons/general/action/edit.svg')
  ),
  'icons/nav_menu/provider': lazy(
    () => import('./icons/nav_menu/provider.svg')
  ),
  'icons/general/state/search': lazy(
    () => import('./icons/general/state/search.svg')
  ),
  'icons/general/state/setting': lazy(
    () => import('./icons/general/state/setting.svg')
  ),
  'icons/general/state/success2': lazy(
    () => import('./icons/state/success2.svg')
  ),
  'icons/general/state/verification': lazy(
    () => import('./icons/state/verification.svg')
  ),
  'icons/general/file': lazy(() => import('./icons/file.svg')),
  'icons/general/collections': lazy(() => import('./icons/collections.svg')),
  'icons/categories/buy_bonus': loadableComponent(
    () => import('./icons/categories/buy_bonus.svg')
  ),
  'icons/categories/exclusives': loadableComponent(
    () => import('./icons/categories/exclusives.svg')
  ),
  'icons/general/alert/error': lazy(() => import('./icons/warning2.svg')),
  'icons/general/alert/info': lazy(() => import('./icons/warning2.svg')),
  'icons/general/alert/success': lazy(() => import('./icons/check.svg')),
  'icons/casino/item/jackpot': lazy(
    () => import('./icons/casino/item/jackpot.svg')
  ),
  'icons/general/state/not_verified2': lazy(
    () => import('./icons/not_verified2.svg')
  ),
  'icons/general/camera': lazy(() => import('./icons/camera.svg')),
  'icons/general/video': lazy(() => import('./icons/video.svg')),
  'icons/general/notification-on': lazy(
    () => import('./icons/notification-on.svg')
  ),
  'icons/general/support/google': lazy(
    () => import('./icons/general/support/google.svg')
  ),
  'icons/general/item/vip': lazy(() => import('./icons/general/item/vip.svg'))
};
