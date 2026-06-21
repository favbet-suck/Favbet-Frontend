import { COMPONENTS_TYPES } from '@namespace/cms';
import { QuizDetails, QuizzesList } from '@namespace/quizzes';
import Language from '../../common/Language';
import { Logo } from '../../common/Logo';
import { getAsyncImportWithFlag } from '../../utils/getAsyncImportWithFlag';
import Footer from '../Footer';
import HeaderWrapper from '../Header';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PRE_MATCH_SPORTS_MENU]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/components/SportsMenu/List/PreMatchList'),
    'PreMatchList'
  ),
  [COMPONENTS_TYPES.PRE_MATCH_FILTER_MENU]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/SportsMenu/List/PreMatchFilterList'
      ),
    'PreMatchFilterList'
  ),
  [COMPONENTS_TYPES.PRE_MATCH_SPORTS_CATEGORIES_MENU]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/SportsCategoriesMenu/PreMatchCategoriesMenu'
      ),
    'PreMatchCategoriesMenu'
  ),
  [COMPONENTS_TYPES.PRE_MATCH_CATEGORIES_TOURNAMENTS_MENU]:
    getAsyncImportWithFlag(
      () =>
        import('@namespace/sports/src/components/CategoriesTournamentsMenu'),
      'CategoriesTournamentsMenu'
    ),
  [COMPONENTS_TYPES.PRE_MATCH_SPORTS_MENU_SLIDER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsMenu/PreMatchGrid')
  ),
  [COMPONENTS_TYPES.SPORTS_MENU_BY_CONFIG]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsMenuByConfig')
  ),
  [COMPONENTS_TYPES.LIVE_SPORTS_MENU]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsMenu/List/LiveList')
  ),
  [COMPONENTS_TYPES.LIVE_SPORTS_MENU_SLIDER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsMenu/LiveSlider'),
    'LiveSlider'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_SEARCH]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsBookSearch')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TOP_EVENTS_MENU]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TopEventsMenu')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TOP_EVENTS_MENU_2]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TopEventsMenu2')
  ),
  [COMPONENTS_TYPES.SEARCH_BACK_HEADER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/common/SearchBackHeader')
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_CATEGORIES_MENU]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/SportsCategoriesMenu/CyberSportCategoriesMenu'
      ),
    'CyberSportCategoriesMenu'
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_MENU]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/SportsMenu/List/CyberSportMenuList'
      ),
    'CyberSportMenuList'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_REDIRECT]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsRedirect')
  ),
  [COMPONENTS_TYPES.CYBER_SPORTS_MICRODATA]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/EventsMicrodata/CyberSportsMicrodata'
      ),
    'CyberSportsMicrodata'
  ),
  [COMPONENTS_TYPES.SPORTS_MICRODATA]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/EventsMicrodata/SportsMicrodata'
      ),
    'SportsMicrodata'
  ),
  [COMPONENTS_TYPES.TOP_EVENTS_MICRODATA]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/EventsMicrodata/TopEventsMicrodata'
      ),
    'TopEventsMicrodata'
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_SLIDER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/CyberSportSlider'),
    'CyberSportSlider'
  ),

  [COMPONENTS_TYPES.LIVE_EVENTS_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveEventsButton')
  ),
  [COMPONENTS_TYPES.GO_TO_TOURNAMENT_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/GoToTournamentButton')
  ),
  [COMPONENTS_TYPES.LIVE_FAVORITES_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveFavoritesButton')
  ),
  [COMPONENTS_TYPES.PRE_MATCH_FAVORITES_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/PreMatchFavoritesButton')
  ),

  // OneEvent
  [COMPONENTS_TYPES.PRE_MATCH_ONE_EVENT]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/PreMatchOneEvent')
  ),
  [COMPONENTS_TYPES.LIVE_ONE_EVENT]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveOneEvent')
  ),
  //

  // Lines
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/PreMatchEvents')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_CUSTOM_FILTER_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/CustomFilterEvents'),
    'CustomFilterEvents'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_FAVORITE_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/FavoriteEvents/PreMatchFavoriteEvents'
        )
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_LIVE_FAVORITE_EVENTS]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/FavoriteEvents/LiveFavoriteEvents'
      )
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_FILTERED_EVENTS_BY_PARAMS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/PreMatchFilteredEventsByParams'
        )
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_FILTERED_EVENTS_BY_CONFIG]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/PreMatchFilteredEventsByConfig'
        )
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_LIVE_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveEvents')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_POPULAR_BETS_EVENTS]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/components/Popular/Grid/PopularBetsEvents')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_CARDS_POPULAR_BETS_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/Popular/Cards/PreMatchPopularBetsEventsCards'
        )
    ),
  [COMPONENTS_TYPES.CYBER_SPORT_CARDS_POPULAR_BETS_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/Popular/Cards/CyberSportPopularBetsEventsCards'
        )
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TOP_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TopEvents'),
    'TopEvents'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TOP_EVENTS_2]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TopEvents'),
    'TopEvents'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TOP_LIVE_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TopLiveEvents'),
    'TopLiveEvents'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_CATEGORY_EVENTS]:
    getAsyncImportWithFlag(
      () => import('@namespace/sports/src/components/PreMatchCategoryEvents'),
      'PreMatchCategoryEvents'
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_TOURNAMENT_EVENTS]:
    getAsyncImportWithFlag(
      () => import('@namespace/sports/src/components/PreMatchTournamentEvents'),
      'PreMatchTournamentEvents'
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_CATEGORY_EVENTS_EXTENDED]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/PreMatchCategoryEventsExtended'
        ),
      'PreMatchCategoryEventsExtended'
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_PRE_MATCH_TOURNAMENT_EVENTS_EXTENDED]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/PreMatchTournamentEventsExtended'
        ),
      'PreMatchTournamentEventsExtended'
    ),
  [COMPONENTS_TYPES.SPORTS_BOOK_LIVE_ALL_EVENTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveAllEvents')
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_LIVE_CALENDAR]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveCalendar'),
    'LiveCalendar'
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_LIVE_CATEGORIES_EVENTS]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/components/CyberSportLiveCategoryEvents'),
    'CyberSportLiveCategoryEvents'
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_POPULAR_BETS_EVENTS]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/Popular/Grid/CyberSportPopularBetsEvents'
      )
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_PRE_MATCH_CATEGORY_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/CyberSportPreMatchCategoryEvents'
        ),
      'CyberSportPreMatchCategoryEvents'
    ),
  [COMPONENTS_TYPES.CYBER_SPORT_PRE_MATCH_TOURNAMENT_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/CyberSportPreMatchTournamentEvents/CyberSportPreMatchTournamentEvents'
        ),
      'CyberSportPreMatchTournamentEvents'
    ),
  [COMPONENTS_TYPES.CYBER_SPORT_PRE_MATCH_TOURNAMENT_EVENTS_EXTENDED]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/CyberSportPreMatchTournamentEvents/CyberSportPreMatchTournamentEventsExtended'
        ),
      'CyberSportPreMatchTournamentEventsExtended'
    ),
  [COMPONENTS_TYPES.CYBER_SPORT_PRE_MATCH_FAVORITE_EVENTS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '@namespace/sports/src/components/CyberSportFavoriteEvents/CyberSportFavoritePreMatchEvents'
        ),
      'CyberSportFavoritePreMatchEvents'
    ),
  [COMPONENTS_TYPES.CYBER_SPORT_LIVE_FAVORITE_EVENTS]: getAsyncImportWithFlag(
    () =>
      import(
        '@namespace/sports/src/components/CyberSportFavoriteEvents/CyberSportFavoriteLiveEvents'
      ),
    'CyberSportFavoriteLiveEvents'
  ),
  [COMPONENTS_TYPES.SPORTS_BOOK_TEASERS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/Teasers')
  ),
  [COMPONENTS_TYPES.TEASERS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/TeasersVersion2'),
    'TeasersVersion2'
  ),
  [COMPONENTS_TYPES.EXPRESS_DAY_LINK]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'ExpressDayLink'
  ),
  [COMPONENTS_TYPES.BACK_HEADER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/BackHeader')
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_BACK_HEADER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/CyberSportBackHeader'),
    'CyberSportBackHeader'
  ),
  [COMPONENTS_TYPES.SPORTS_LOBBY_HEADER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/SportsLobbyHeader'),
    'SportsLobbyHeader'
  ),
  [COMPONENTS_TYPES.POPULAR_SPORTS]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/PopularSports'),
    'PopularSports'
  ),

  [COMPONENTS_TYPES.SMARTICO_RESTRICTED_SCREEN]: getAsyncImportWithFlag(
    () => import('@namespace/smartico'),
    'SmarticoRestrictedScreen'
  ),
  [COMPONENTS_TYPES.SUB_MENU]: getAsyncImportWithFlag(
    () => import('../SubMenu')
  ),
  [COMPONENTS_TYPES.TABS_MENU]: getAsyncImportWithFlag(
    () => import('../TabsMenu'),
    'TabsMenu'
  ),
  [COMPONENTS_TYPES.BET_SLIP]: getAsyncImportWithFlag(
    () => import('@namespace/betslip'),
    'BetSlip'
  ),
  [COMPONENTS_TYPES.BET_SLIP_GLOBAL]: getAsyncImportWithFlag(
    () => import('@namespace/betslip'),
    'BetSlipGlobal'
  ),
  [COMPONENTS_TYPES.BET_SLIP_LOCAL]: getAsyncImportWithFlag(
    () => import('@namespace/betslip'),
    'BetSlipLocal'
  ),
  [COMPONENTS_TYPES.MY_BETS]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'MyBets'
  ),
  [COMPONENTS_TYPES.MULTIPLE_OF_THE_DAY]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'MultipleOfTheDay'
  ),
  [COMPONENTS_TYPES.BETS_FROM_EXTERNAL]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'AddBetsFromExternal'
  ),
  [COMPONENTS_TYPES.MULTI_BETS_FROM_EXTERNAL]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'AddMultiBetsFromExternal'
  ),

  [COMPONENTS_TYPES.BETS_SPORT_HISTORY]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'BetsHistory'
  ),
  [COMPONENTS_TYPES.BETS_CASINO_HISTORY]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'CasinoHistory'
  ),

  [COMPONENTS_TYPES.SPORTS_RESULTS]: getAsyncImportWithFlag(
    () => import('@namespace/results'),
    'SportsResults'
  ),
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ChangePassword'
  ),
  [COMPONENTS_TYPES.CHANGE_PHONE_NUMBER]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ChangePhoneNumber'
  ),

  [COMPONENTS_TYPES.LOGIN_STEPPER]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'LoginStepper'
  ),
  [COMPONENTS_TYPES.REGISTER]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'Register'
  ),
  [COMPONENTS_TYPES.REGISTER_SUCCESS]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'RegisterSuccess'
  ),
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'PasswordRecovery'
  ),
  [COMPONENTS_TYPES.EMAIL_VERIFICATION_SUCCESS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'EmailVerificationSuccess'
  ),
  [COMPONENTS_TYPES.EMAIL_VERIFICATION_ERROR]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'EmailVerificationError'
  ),

  [COMPONENTS_TYPES.HTML_SNIPPET]: getAsyncImportWithFlag(
    () => import('@namespace/snippets'),
    'HtmlContent'
  ),
  [COMPONENTS_TYPES.HTML_SEGMENTED_SNIPPET]: getAsyncImportWithFlag(
    () => import('@namespace/snippets'),
    'HTMLSegmentedSnippet'
  ),
  [COMPONENTS_TYPES.CONTENT_PAGE_MENU]: getAsyncImportWithFlag(
    () => import('../ContentPageMenu')
  ),

  [COMPONENTS_TYPES.BANNER]: getAsyncImportWithFlag(() => import('../Banner')),
  [COMPONENTS_TYPES.SCROLLER]: getAsyncImportWithFlag(
    () => import('../Scroller')
  ),

  [COMPONENTS_TYPES.CASINO_GAMES]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'Games'
  ),
  [COMPONENTS_TYPES.GAME_PLAY]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'GamePlay'
  ),
  [COMPONENTS_TYPES.PROVIDER_GAMES]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'ProviderGames'
  ),
  [COMPONENTS_TYPES.CASINO_GAME_CONTAINER]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'GameContainer'
  ),
  [COMPONENTS_TYPES.GAME_LAUNCHER]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'GameLauncher'
  ),
  [COMPONENTS_TYPES.CASINO_LAUNCH_REDIRECT]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'CasinoLaunchRedirect'
  ),
  [COMPONENTS_TYPES.INSTANT_GAME_LAUNCHER]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'InstantGame'
  ),
  [COMPONENTS_TYPES.CASINO_BREAD_CRUMBS_MICRODATA]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'CasinoBreadCrumbsMicrodata'
  ),
  [COMPONENTS_TYPES.GAMES_LIST_WIDGET]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'GamesListWidget'
  ),
  [COMPONENTS_TYPES.CASINO_GAMES_SEARCH]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'CasinoGamesSearch'
  ),
  [COMPONENTS_TYPES.MANDATORY_LIMIT_GAME_RESTRICTIONS]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'MandatoryLimitGameRestrictions'
  ),
  [COMPONENTS_TYPES.JACKPOT_IN_HOUSE_MOBILE]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'JackpotMobileWidget'
  ),

  [COMPONENTS_TYPES.VIRTUAL_SPORTS_SUB_MENU]: getAsyncImportWithFlag(
    () => import('@namespace/virtual-sports'),
    'VirtualSportsSubMenu'
  ),
  [COMPONENTS_TYPES.VIRTUAL_SPORTS_LOBBY]: getAsyncImportWithFlag(
    () => import('@namespace/virtual-sports'),
    'VirtualSportsLobby'
  ),
  [COMPONENTS_TYPES.VIRTUAL_SPORT_LOBBY_MENU]: getAsyncImportWithFlag(
    () => import('@namespace/virtual-sports'),
    'VirtualSportLobbyMenu'
  ),
  [COMPONENTS_TYPES.VIRTUAL_SPORT_LAUNCHER]: getAsyncImportWithFlag(
    () => import('@namespace/virtual-sports'),
    'VirtualSportLauncher'
  ),
  [COMPONENTS_TYPES.VIRTUAL_SPORTS_GAMES_LIST_WIDGET]: getAsyncImportWithFlag(
    () => import('@namespace/virtual-sports'),
    'VsGamesListWidget'
  ),

  [COMPONENTS_TYPES.PERSONAL_OFFICE_MENU]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'PersonalOfficeMenu'
  ),

  [COMPONENTS_TYPES.PAGE_TITLE]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'PageTitle'
  ),
  [COMPONENTS_TYPES.PAGE_SUBMENU]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'PageSubmenu'
  ),
  [COMPONENTS_TYPES.PAGE_BACK]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'PageBack'
  ),

  [COMPONENTS_TYPES.REDIRECT]: getAsyncImportWithFlag(
    () => import('@namespace/common'),
    'RedirectComponent'
  ),
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ProfileDocuments'
  ),
  [COMPONENTS_TYPES.PROFILE_READONLY_DOCUMENTS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ProfileReadonlyDocuments'
  ),
  [COMPONENTS_TYPES.VERIFICATION_DOCUMENTS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'VerificationDocuments'
  ),
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'VerificationSuccessUpload'
  ),
  [COMPONENTS_TYPES.KYCAID_VERIFICATION]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'KycaidVerification'
  ),
  [COMPONENTS_TYPES.PROFILE_BANK_ACCOUNTS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ProfileBankAccounts'
  ),
  [COMPONENTS_TYPES.PROFILE_BANK_ACCOUNT_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ProfileBankAccountDetails'
  ),
  [COMPONENTS_TYPES.USER_NOTIFICATIONS]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'UserNotifications'
  ),
  [COMPONENTS_TYPES.TRANSACTIONS_HISTORY]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'TransactionsHistory'
  ),
  [COMPONENTS_TYPES.BONUSES_HISTORY]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'BonusesHistory'
  ),
  [COMPONENTS_TYPES.SUCCESSFUL_DEPOSIT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'SuccessfulDeposit'
  ),
  [COMPONENTS_TYPES.UNSUCCESSFUL_DEPOSIT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'UnsuccessfulDeposit'
  ),
  [COMPONENTS_TYPES.PENDING_DEPOSIT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'PendingDeposit'
  ),
  [COMPONENTS_TYPES.SW_DEPOSIT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'Deposit'
  ),
  [COMPONENTS_TYPES.SW_WITHDRAW]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'Withdraw'
  ),
  [COMPONENTS_TYPES.MONEYBOX]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'Moneybox'
  ),
  [COMPONENTS_TYPES.DEPOSIT_LOG_COMPONENT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'DepositLogComponent'
  ),
  [COMPONENTS_TYPES.DEPOSIT_RESULT_REDIRECT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'DepositResultRedirectComponent'
  ),

  [COMPONENTS_TYPES.BETS_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'BetDetails'
  ),
  [COMPONENTS_TYPES.BETS_DETAILS2]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'BetDetails2'
  ),
  [COMPONENTS_TYPES.CASINO_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'CasinoDetails'
  ),

  [COMPONENTS_TYPES.ALL_TYPES_BONUSES_HISTORY]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/AllTypesBonusesHistoryList')
  ),
  [COMPONENTS_TYPES.ALL_TYPES_BONUSES_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/AllTypesBonusesList')
  ),
  [COMPONENTS_TYPES.FREE_SPIN_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FreeSpinBonusDetails')
  ),
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FreeSpinBonusesList')
  ),
  [COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FreeSpinBonusesHistoryList')
  ),
  [COMPONENTS_TYPES.RISK_FREE_BONUSES_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/RiskFreeBonusesList')
  ),
  [COMPONENTS_TYPES.RISK_FREE_BONUSES_HISTORY_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/RiskFreeBonusesHistoryList')
  ),
  [COMPONENTS_TYPES.RISK_FREE_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/RiskFreeBonusDetails')
  ),
  [COMPONENTS_TYPES.FUNDS_BONUSES_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FundsBonusesList')
  ),
  [COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FundsBonusesHistoryList')
  ),
  [COMPONENTS_TYPES.FUNDS_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/FundsBonusDetails')
  ),
  [COMPONENTS_TYPES.BS_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/BsBonusDetails')
  ),
  [COMPONENTS_TYPES.BONUS_PROMO_CODE]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/PromoCode')
  ),
  [COMPONENTS_TYPES.JACKPOT_BONUSES_LIST]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/components/JackpotsWinsBonusesList')
  ),
  [COMPONENTS_TYPES.PWB_BONUSES_NOTIFICATION]: getAsyncImportWithFlag(
    () => import('@namespace/notifications/src/common/PWBBonusNotification')
  ),

  [COMPONENTS_TYPES.LOG_ON_TIMER]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'LogOnTimer'
  ),

  [COMPONENTS_TYPES.RESPONSIBLE_GAMBLING]: getAsyncImportWithFlag(
    () => import('@namespace/responsible-gambling'),
    'ResponsibleGambling'
  ),

  [COMPONENTS_TYPES.SELF_EXCLUSION]: getAsyncImportWithFlag(
    () => import('@namespace/responsible-gambling'),
    'SelfExclusion'
  ),

  [COMPONENTS_TYPES.LIMIT]: getAsyncImportWithFlag(
    () => import('@namespace/responsible-gambling'),
    'Limit'
  ),

  [COMPONENTS_TYPES.REALITY_CHECK]: getAsyncImportWithFlag(
    () => import('@namespace/responsible-gambling'),
    'RealityCheck'
  ),

  [COMPONENTS_TYPES.GAMING_ACTIVITY]: getAsyncImportWithFlag(
    () => import('@namespace/responsible-gambling'),
    'GamingActivity'
  ),

  [COMPONENTS_TYPES.MESSAGES_INBOX]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'MailInbox'
  ),
  [COMPONENTS_TYPES.MESSAGES_SENT]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'MailOutbox'
  ),
  [COMPONENTS_TYPES.SEND_MESSAGE]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'MailNewMessage'
  ),
  [COMPONENTS_TYPES.MESSAGE_PREVIEW]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'MailMessageDetails'
  ),
  [COMPONENTS_TYPES.INFO_PAGE]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'Info'
  ),

  [COMPONENTS_TYPES.MOBILE_APP_BANNER]: getAsyncImportWithFlag(
    () => import('@namespace/native-app'),
    'MobileAppBanner'
  ),

  [COMPONENTS_TYPES.HEADER]: HeaderWrapper,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.BOTTOM_NAVIGATION_MENU]: getAsyncImportWithFlag(
    () => import('../BottomNavigationMenu')
  ),
  [COMPONENTS_TYPES.FULL_SCREEN_POPUP]: getAsyncImportWithFlag(
    () => import('../FullScreenPopup')
  ),
  [COMPONENTS_TYPES.LOBBY_MENU]: getAsyncImportWithFlag(
    () => import('../LobbyMenu')
  ),

  [COMPONENTS_TYPES.PROMOTIONS]: getAsyncImportWithFlag(
    () => import('@namespace/promotions/src/components/Promotions')
  ),
  [COMPONENTS_TYPES.PROMOTION]: getAsyncImportWithFlag(
    () => import('@namespace/promotions/src/components/Promotion')
  ),
  [COMPONENTS_TYPES.RECENTLY_COMPLETED_PROMOTIONS]: getAsyncImportWithFlag(
    () =>
      import('@namespace/promotions/src/components/RecentlyCompletedPromotions')
  ),

  [COMPONENTS_TYPES.BURGER]: getAsyncImportWithFlag(
    () => import('../BurgerMenu')
  ),
  [COMPONENTS_TYPES.PRE_MATCH_BREADCRUMBS_MICRODATA]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/components/PreMatchBreadCrumbsMicrodata')
  ),
  [COMPONENTS_TYPES.LIVE_BREADCRUMBS_MICRODATA]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/LiveBreadCrumbsMicrodata')
  ),
  [COMPONENTS_TYPES.CYBER_SPORT_BREADCRUMBS_MICRODATA]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/components/CyberSportBreadCrumbsMicrodata'),
    'CyberSportBreadCrumbsMicrodata'
  ),
  [COMPONENTS_TYPES.LOGO]: Logo,
  [COMPONENTS_TYPES.LANGUAGE]: Language,
  [COMPONENTS_TYPES.THEMES_SWITCHER]: getAsyncImportWithFlag(
    () => import('@namespace/common'),
    'ThemesSwitcher'
  ),
  [COMPONENTS_TYPES.CLOCK]: getAsyncImportWithFlag(
    () => import('../../common/Clock')
  ),
  [COMPONENTS_TYPES.FOOTER_CLOCK]: getAsyncImportWithFlag(
    () => import('../../common/FooterClock')
  ),
  [COMPONENTS_TYPES.LOGIN_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'LoginButton'
  ),
  [COMPONENTS_TYPES.REGISTER_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'RegisterButton'
  ),
  [COMPONENTS_TYPES.DEPOSIT_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'DepositButton'
  ),
  [COMPONENTS_TYPES.QUICK_DEPOSIT_BUTTON]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'QuickDepositButton'
  ),
  [COMPONENTS_TYPES.NOTIFICATION_CENTER]: getAsyncImportWithFlag(
    () => import('@namespace/notification-center'),
    'NotificationCenter'
  ),
  [COMPONENTS_TYPES.FAST_LOGIN]: getAsyncImportWithFlag(
    () => import('@namespace/auth'),
    'FastLogin'
  ),
  [COMPONENTS_TYPES.USER_BLOCK]: getAsyncImportWithFlag(
    () => import('../User'),
    'User'
  ),
  [COMPONENTS_TYPES.NAVIGATION]: getAsyncImportWithFlag(
    () => import('../Navigation'),
    'Navigation'
  ),
  [COMPONENTS_TYPES.FOOTER_MENU]: getAsyncImportWithFlag(
    () => import('../FooterMenu'),
    'FooterMenu'
  ),
  [COMPONENTS_TYPES.NATIVE_APPS_LINK]: getAsyncImportWithFlag(
    () => import('@namespace/native-app'),
    'NativeAppsLink'
  ),

  [COMPONENTS_TYPES.DEPOSIT_RESULT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'DepositResult'
  ),
  [COMPONENTS_TYPES.WITHDRAW_RESULT]: getAsyncImportWithFlag(
    () => import('@namespace/payments-sw'),
    'DepositResult'
  ),
  [COMPONENTS_TYPES.COLOR_SCHEME_SWITCHER]: getAsyncImportWithFlag(
    () => import('../ColorSchemeSwitcher')
  ),
  [COMPONENTS_TYPES.BACK_TO_TOP]: getAsyncImportWithFlag(
    () => import('../../common/BackToTop')
  ),

  [COMPONENTS_TYPES.SYSTEM_BET_CALCULATOR]: getAsyncImportWithFlag(
    () => import('@namespace/bets'),
    'SystemBetCalculator'
  ),

  [COMPONENTS_TYPES.CASINO_IN_HOUSE_JACKPOT_IN_BANNER]: getAsyncImportWithFlag(
    () => import('@namespace/games'),
    'JackpotInHouseInBanner'
  ),
  [COMPONENTS_TYPES.COOKIE_MANAGEMENT]: getAsyncImportWithFlag(
    () => import('@namespace/cookie-management'),
    'CookieManagement'
  ),

  [COMPONENTS_TYPES.SERVICES_LIST_WIDGET]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/ServicesListWidget'),
    'ServicesListWidget'
  ),
  [COMPONENTS_TYPES.SETTINGS]: getAsyncImportWithFlag(
    () => import('../Settings')
  ),
  [COMPONENTS_TYPES.SETTINGS_POPUP]: getAsyncImportWithFlag(
    () => import('../SettingsPopup')
  ),
  [COMPONENTS_TYPES.SMARTICO_ICON]: getAsyncImportWithFlag(
    () => import('@namespace/smartico'),
    'SmarticoIcon'
  ),
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGES]: getAsyncImportWithFlag(
    () => import('@namespace/notification-center'),
    'NotificationMessages'
  ),
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGE_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/notification-center'),
    'NotificationMessageDetails'
  ),

  [COMPONENTS_TYPES.IFRAME_PROXY]: getAsyncImportWithFlag(
    () => import('@namespace/cms'),
    'IframeProxy'
  ),
  [COMPONENTS_TYPES.PANDASCORE_IFRAME_PROXY]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/components/PandascoreIframeProxy'),
    'PandascoreIframeProxy'
  ),
  [COMPONENTS_TYPES.COOKIE_BOT_DATA]: getAsyncImportWithFlag(
    () => import('@namespace/cookie-management'),
    'CookieBotData'
  ),

  [COMPONENTS_TYPES.CONFIRM_EMAIL]: getAsyncImportWithFlag(
    () => import('@namespace/account'),
    'ConfirmEmail'
  ),

  [COMPONENTS_TYPES.KWIZBOT]: getAsyncImportWithFlag(
    () => import('@namespace/chats'),
    'KwizBot'
  ),
  [COMPONENTS_TYPES.BLOG_LOBBY]: getAsyncImportWithFlag(
    () => import('@namespace/articles/src/components/BlogLobby'),
    'BlogLobby'
  ),
  [COMPONENTS_TYPES.BLOG_ARTICLE_DETAILS]: getAsyncImportWithFlag(
    () => import('@namespace/articles/src/components/BlogArticleDetails'),
    'BlogArticleDetails'
  ),
  [COMPONENTS_TYPES.QUIZZES_LIST]: QuizzesList,
  [COMPONENTS_TYPES.QUIZZES_DETAILS]: QuizDetails
};
