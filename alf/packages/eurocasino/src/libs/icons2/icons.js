import { lazy } from 'react';
//  Use loadableComponent when you need to display an icon on the SSR side
import loadableComponent from '@loadable/component';

export default {
  /* Eurocasino/UA13 */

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
  'icons/general/arrow_right_2': lazy(() => import('./icons/ArrowRight2.svg')),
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
  'icons/general/play_fill': lazy(() => import('./icons/play_fill.svg')),
  'icons/general/money': lazy(() => import('./icons/money.svg')),
  'icons/general/down': lazy(() => import('./icons/down.svg')),
  'icons/general/up': lazy(() => import('./icons/up.svg')),
  'icons/general/right': lazy(() => import('./icons/right.svg')),
  'icons/general/nav/dropdown_down': loadableComponent(
    () => import('./icons/nav/down.svg')
  ),
  'icons/general/plus': lazy(() => import('./icons/plus.svg')),
  'icons/general/minus': lazy(() => import('./icons/minus.svg')),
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

  'icons/general/state/hide': lazy(
    () => import('./icons/general/state/hide.svg')
  ),
  'icons/general/state/show': lazy(
    () => import('./icons/general/state/show.svg')
  ),
  'icons/general/action/success': lazy(
    () => import('./icons/state/success3.svg')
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
  'icons/general/state/info': lazy(() => import('./icons/info.svg')),
  'icons/general/wechat': lazy(() => import('./icons/wechat.svg')),
  'icons/general/state/success': lazy(
    () => import('./icons/state/success.svg')
  ),
  'icons/general/state/canceled': lazy(() => import('./icons/state/error.svg')),
  'icons/general/state/in-process': lazy(
    () => import('./icons/state/in-process.svg')
  ),
  'icons/general/item/clock-bets': lazy(() => import('./icons/clock-bets.svg')),
  'icons/general/action/close': lazy(
    () => import('./icons/general/action/close.svg')
  ),
  'icons/general/action/delete': lazy(
    () => import('./icons/general/action/delete.svg')
  ),
  'icons/general/action/copy': lazy(
    () => import('./icons/general/action/copy.svg')
  ),
  'icons/general/action/edit': lazy(
    () => import('./icons/general/action/edit.svg')
  ),
  'icons/general/action/play_fill': lazy(
    () => import('./icons/general/action/play_fill.svg')
  ),
  'icons/general/nav/left': lazy(() => import('./icons/general/nav/left.svg')),
  'icons/general/nav/right': loadableComponent(
    () => import('./icons/general/nav/right.svg')
  ),
  'icons/nav_menu/provider': lazy(
    () => import('./icons/nav_menu/provider.svg')
  ),
  'icons/nav_menu/provider_active': lazy(
    () => import('./icons/nav_menu/providerActive.svg')
  ),
  'icons/nav_menu/promotions': lazy(
    () => import('./icons/nav_menu/promotions.svg')
  ),
  'icons/nav_menu/transactions': lazy(
    () => import('./icons/nav_menu/transactions.svg')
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
  'icons/general/state/clock': lazy(() => import('./icons/state/clock.svg')),
  'icons/general/file': lazy(() => import('./icons/file.svg')),
  'icons/general/collections': lazy(() => import('./icons/collections.svg')),
  'icons/categories/buy_bonus': loadableComponent(
    () => import('./icons/categories/buy_bonus.svg')
  ),
  'icons/categories/dice_games': loadableComponent(
    () => import('./icons/categories/dice_games.svg')
  ),
  'icons/general/alert/error': lazy(() => import('./icons/warning2.svg')),
  'icons/general/alert/info': lazy(() => import('./icons/alert/info.svg')),
  'icons/general/alert/success': lazy(() => import('./icons/check.svg')),
  'icons/general/alert/warning': lazy(
    () => import('./icons/alert/warning.svg')
  ),
  'icons/casino/item/jackpot': lazy(
    () => import('./icons/casino/item/jackpot.svg')
  ),
  'icons/general/state/not_verified2': lazy(
    () => import('./icons/not_verified2.svg')
  ),
  'icons/general/state/id': lazy(() => import('./icons/state/id.svg')),
  'icons/general/camera': lazy(() => import('./icons/camera.svg')),
  'icons/general/video': lazy(() => import('./icons/video.svg')),
  'icons/general/notification-on': lazy(
    () => import('./icons/notification-on.svg')
  ),
  'icons/general/support/google': lazy(
    () => import('./icons/general/support/google.svg')
  ),
  'icons/network/telegram': lazy(() => import('./icons/network/telegram.svg')),
  'icons/general/item/vip': lazy(() => import('./icons/general/item/vip.svg')),
  'icons/general/item/shield_verification_error': lazy(
    () => import('./icons/general/item/shield_verification_error.svg')
  ),
  'icons/general/state/notification-bell': lazy(
    () => import('./icons/general/state/notification-bell.svg')
  ),
  'icons/index/counter-general': lazy(
    () => import('./icons/index/counter-general.svg')
  ),
  'icons/general/state/news': lazy(
    () => import('./icons/general/state/news.svg')
  ),
  'icons/nav_menu/promos': lazy(() => import('./icons/nav_menu/promos.svg')),
  'icons/nav_menu/history': lazy(() => import('./icons/nav_menu/history.svg')),
  'icons/general/state/ic-casino': lazy(
    () => import('./icons/general/state/ic_casino.svg')
  ),
  'icons/general/state/settings-default': lazy(
    () => import('./icons/general/state/settings-default.svg')
  ),
  'icons/general/state/settings-selected': lazy(
    () => import('./icons/general/state/settings-selected.svg')
  ),
  'icons/general/state/usd': lazy(() => import('./icons/state/usd.svg')),
  'icons/general/nav/go-to': lazy(
    () => import('./icons/general/nav/go-to.svg')
  ),
  'icons/general/action/down': lazy(
    () => import('./icons/general/action/down.svg')
  ),
  'icons/nav_menu/bottom-arrow': lazy(
    () => import('./icons/nav_menu/bottom-arrow.svg')
  ),
  'icons/general/nav/up': lazy(() => import('./icons/general/nav/up.svg')),
  'icons/general/nav/down': lazy(() => import('./icons/general/nav/down.svg')),
  'icons/general/announcement': lazy(() => import('./icons/announcement.svg'))
};
