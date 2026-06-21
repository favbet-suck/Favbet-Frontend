## Sportsbook Components
(uppercase key is frontend constant that used to render component, 
value means component id, that used in CMS )

  
### PRE_MATCH_SPORTS_MENU: 'preMatch-sports-menu'
* `config`:
  * `showCategories` - boolean, default value: `false`. optional field, that enables to show expanding categories under menu item.
------
  
### PRE_MATCH_FILTER_MENU: 'preMatch-filter-menu'
This component is like PRE_MATCH_SPORTS_MENU, but with filtering by tournaments
* `config`:
  * `showCategories` - boolean, default value: `true`. optional field, that enables to show expanding categories under menu item. 
  * `showTournaments` - boolean, default value: `true`.
  * `isSingleTournament` - boolean, default value: `false`. use filtering by single tournament. If false - user can filter by checking few tournament. 
  * `isShowEventsCount` - boolean. default value: `false`. Shows count of events in menu. 
-------

### SPORTS_MENU_BY_CONFIG: 'sports-menu-by-config'
Configurable items in sports menu
* `config`:
  * `mainTitle`: string, default `''`. Key title of menu. Ex. `"euro.sportsMenu.mainTitle"`
  * `categoryTitle` string, , default `''`. Key title of category. Ex. `"euro.sportsMenu.categoryTitle"`
  * `sportId`: number, mandatory field. Used to show sport icon. Ex. `1`
  * `sportSlug`: string, default `''`. Used to make route to event. Ex. `"soccer"`
  * `filterPathname`: string, default `''`. Ex. `"/euro2020/filter"`
  * `tournaments`: array, default `[]`. Array of tournaments in objects, for ex. `{ "name": "euro.sportsMenu.tournament.events", "id": 18528, "countryId": 212 }`
--------
  
### PRE_MATCH_SPORTS_CATEGORIES_MENU: 'preMatch-sports-categories-menu'
Haven't any configs

-------
### CYBER_SPORT_CATEGORIES_MENU: 'sportsBook-cybersport-tournaments-menu'
Haven't any configs

-----
### LIVE_SPORTS_MENU: 'live-sports-menu'
* `config`:
  * `isShowAll` - boolean. default `false`. To display list item `All items*`
  * `showCategories` - boolean. optional field, that enables to show expanding categories under menu item. 
--------

### LIVE_SPORTS_MENU_SLIDER: 'live-sports-menu-slider'
* `config`:
  * `isShowAll` - boolean. default `false`. To display list item `All items*`
---------
  
### PRE_MATCH_SPORTS_MENU_SLIDER: 'preMatch-sports-menu-slider'
Haven't any configs

------
### CYBER_SPORT_MENU: 'cybersport-menu'
* `config`:
  * `showCategories` - boolean, default value: `false`. optional field, that enables to show expanding categories under menu item.

-------

------
### SPORTS_BOOK_EVENTS: 'sportsbookevents'


-----
### SPORTS_BOOK_SEARCH: 'sports-book-search'
* `config`:
  * `isAutofocus`  - boolean, default value: `false`.
  * `isPopup`  - boolean, default value: `true`.
  
-------
### SPORTS_BOOK_TOP_EVENTS_MENU: 'sports-book-top-events-menu'
* `config`:
  * `isShowImages`  - boolean, default value: `false`.
  * `sportIds` - array of numbers, default `[]`. Filtering events by ids, that includes in array. Ex. "sportIds": `[85]` show only cybersport items

----

### SPORTS_BOOK_TOP_EVENTS_MENU_2: 'presets'
described in CMS

-------

### SPORTS_BOOK_TOP_LIVE_EVENTS: 'sports-book-top-live-events'
* `config`:
  * `pageSize`, number, default `3`
  * `type` - string, default `'vertical'`
  * `isShowMore` boolean, default `true`
  * `isShowStatistics` boolean, default `true`
  
-----
### SEARCH_BACK_HEADER: 'search-back-header'
* `config`:
  * `title` - string

-----------

### SPORTS_BOOK_REDIRECT: 'sports-book-redirect'
* `config`:
  * `serviceId` - string, mandatory field to identify route to redirect. Ex. `0` system determine to redirect to prematch sports

---------

### LIVE_EVENTS_BUTTON: 'live-events-button'
* `config`:
  * `isShowAll` - boolean, default `false`
  
------

### LIVE_FAVORITES_BUTTON: 'live-favorites-button'
Haven't any configs

--------

### GO_TO_TOURNAMENT_BUTTON: 'go-to-tournament-button'
* `config`:
  * `filterPathname` - string, mandatory value. Need to create route to tournament
  * `tournamentId` - number or string, mandatory value. Need to create route to tournament
  * `title` - string, mandatory value. Key of title 
  * `sportSlug` - string, mandatory value. Need to create route to tournament

------

### PRE_MATCH_FAVORITES_BUTTON: 'pre-match-favorites-button'
Haven't any configs

---

### BACK_HEADER: 'back-header'
* `config`:
  * `title` - string, default `''`
  * `forActiveSport` - boolean, default `false`

---

### CYBER_SPORT_BACK_HEADER: 'cybersport-back-header'
* `config`:
  * `title` - string, default `''`
  * `forActiveSport` - boolean, default `false`

---

### PRE_MATCH_ONE_EVENT: 'preMatch-one-event'
* `config`:
  * `isShowEventGroup` - boolean, default `false`
  * `isShowStatUrl` - boolean, default `true`
  * `isShowScoreboard` - boolean, default `true`
  * `isShowSportRadarWidget` - boolean, default `true`

--------

### LIVE_ONE_EVENT: 'live-one-event'
* `config`:
  * `isShowEventGroup` - boolean, default `false`
  * `isShowStatUrl` - boolean, default `true`
  * `isShowScoreboard` - boolean, default `true`
  * `isShowSportRadarWidget` - boolean, default `true`
  
----

### SPORTS_BOOK_PRE_MATCH_EVENTS: 'sports-book-preMatch-events'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`

------------

### SPORTS_BOOK_PRE_MATCH_FILTERED_EVENTS_BY_PARAMS: 'sports-book-preMatch-filtered-events-by-params'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `filterPathname` string, Additional filtering. Ex. `"filterPathname": "/euro2020/filter"`
  
-----------
### SPORTS_BOOK_PRE_MATCH_FILTERED_EVENTS_BY_CONFIG: 'sports-book-preMatch-filtered-events-by-config'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `sportName` - string, default `""`
  * `categoryIds` - array of number or string, Ex. `[]`
  * `tournamentsIds` - array of number or string, Ex. `[18528]`
  
-----------

### SPORTS_BOOK_PRE_MATCH_FAVORITE_EVENTS: 'sports-book-preMatch-favorite-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`, 
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  
--------

### SPORTS_BOOK_LIVE_FAVORITE_EVENTS: 'sports-book-live-favorite-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events

----------
### SPORTS_BOOK_LIVE_EVENTS: 'sports-book-live-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  
-------------
### SPORTS_BOOK_POPULAR_BETS_EVENTS: 'sports-book-popular-bets-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  
---------------
### SPORTS_BOOK_CARDS_POPULAR_BETS_EVENTS: 'sports-book-cards-popular-bets-events'
* `config`:
  * `isShowStatistics` - boolean, default `true`
  
-----------------

### CYBER_SPORT_CARDS_POPULAR_BETS_EVENTS: 'sports-book-cards-cybersport-popular-bets-events'
* `config`:
  * `isShowStatistics` - boolean, default `true`
  
---------------
### SPORTS_BOOK_TOP_EVENTS: 'sports-book-top-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events

------------
### SPORTS_BOOK_TOP_EVENTS_2: 'sports-book-top-events-2'
  the same component used like SPORTS_BOOK_TOP_EVENTS: 'sports-book-top-events'
  
-------------
### SPORTS_BOOK_PRE_MATCH_CATEGORY_EVENTS: 'sports-book-preMatch-category-events'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  
-----------------------
### SPORTS_BOOK_PRE_MATCH_TOURNAMENT_EVENTS: 'sports-book-preMatch-tournament-events'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
-----------
### SPORTS_BOOK_PRE_MATCH_CATEGORY_EVENTS_EXTENDED: 'sports-book-preMatch-category-events-extended'
used only for tablet and mobile
* `config`:
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isShowEventGroup` - boolean, default `false`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.

--------------------------
### SPORTS_BOOK_LIVE_ALL_EVENTS: 'sports-book-live-all-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`  
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
----------------

### CYBER_SPORT_POPULAR_BETS_EVENTS: 'sports-book-cybersport-popular-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
-------------------
### CYBER_SPORT_LIVE_CATEGORIES_EVENTS: 'sports-book-cybersport-live-events'
* `config`:
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `isShowEventGroup` - boolean, Ex. `false`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
--------------
### CYBER_SPORT_PRE_MATCH_CATEGORY_EVENTS: 'sports-book-cybersport-preMatch-events'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
-----------
### CYBER_SPORT_PRE_MATCH_TOURNAMENT_EVENTS: 'sports-book-cybersport-preMatch-tournament-events'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `isShowStartingSoon` - boolean. Ex. `false`. Show starting soon in line
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.

------------------
### CYBER_SPORT_PRE_MATCH_TOURNAMENT_EVENTS_EXTENDED: 'sports-book-cybersport-preMatch-tournament-events-extended'
* `config`:
  * `oddFormats` - array of string. Ex. `["decimal"]`
  * `filters` - object of line filters. Ex. `{"hours": [360, 720],"days": [0,1,2,3,4],"isShowAll": true, "default": "all" }`
  * `isHeadGroupsSortingEnabled` - boolean. Ex. `true`
  * `activeHeadGroupsAmount` - number. Ex. `3`. Numbers of active HeadGroups.
  * `sortingView` - string. Variants: `['icons', "dropdown"]` Ex. `"dropdown"`
  * `sortingTypes` - array of sorting types. Ex. `["tournament","time"]`
  * `lineTitle` - string, optional. Key of title for line.
  * `lineSubTitle` - string, optional. Key of subtitle for line.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
------------------------
### CYBER_SPORT_PRE_MATCH_FAVORITE_EVENTS: 'sports-book-cybersport-preMatch-favorite-events'
* `config`:
  * `isUserGroupsEnabled` boolean, default `false`
  * `isShowEventGroup` - boolean, default `false`
  * `groupsAmount`  - number. Ex. `3`. Numbers of HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`  
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
----------------
### CYBER_SPORT_LIVE_FAVORITE_EVENTS: 'sports-book-cybersport-live-favorite-events'
* `config`:
  * `isUserGroupsEnabled` boolean, default `false`
  * `isShowEventGroup` - boolean, default `false`
  * `groupsAmount`  - number. Ex. `3`. Numbers of HeadGroups.
  * `isDisplayHeadMarkets` - boolean, default `true`
  * `paginationType` one of `"showMore"`, `"infinite"`, `false`,
  * `isShowStatistics` - boolean, default `true`,
  * `isShowVideo` - boolean,  default `true`,
  * `eventsLimitByTournament` - number. Ex. `3`. Limit of events
  * `initialEventsLimit` - number. Ex. `3`. Limit on events to display in line.
  * `moreEventsLimit` - number. Ex. `6`. Limit on events to load  in line.
  
--------------
### SPORTS_BOOK_TEASERS: 'sports-book-teasers'
* `config`:
  * `sportIds` array of numbers, default `[]` . Ids of events to sort for display teasers
  
------------------
### TEASERS: 'teasers'
using in CMS

------------------
### EXPRESS_DAY_LINK: 'express-day-link'
Haven't any configs

------------
### SPORTS_RESULTS: 'sports-results'
* `config`:
  * `isShowCategoryName` boolean, default `true`,
  * `isShowTournamentName` boolean, default `true`,
  * `excludedCategories` array of numbers, default `[]`. Ex. `[977]` excluded results of 977 id category
  
--------------

### VIRTUAL_SPORTS_RESULTS: 'virtual-sports-results'
Haven't any configs

-------------
### SUB_MENU: 'submenu'
* `config`:
  * `mainMenu` - array of objects, menu items. Ex. `[{"id": "in-play","title": "in-play","link": "/live/all"}]`
    * `id` string. Unique id of item
    * `title` string.
    * `link` string. Link of item
    * `tag` string. Short text above the title.
    * `tagColor` string. Background color of tag.
  * `secondMenu` - array of objects, menu items. Ex. `[{"id": "paymentSystems","title": "paymentSystems","link": "/deposits"}, {"id": "needHelp","title": "needHelp","link": "/help-center"}]`
    * the same as `mainMenu` objects
  
-----------

### TABS_MENU: 'tabsmenu'
* `config`:
  * `components` - array of Components from config list in PageComponents. 
  * `defaultTabIndex` number, default `0`. Index of active tab on init moment.
  * `privateTabs` - array of component ids (string).
  
---------------

### BET_SLIP: 'betslip'
* `config`:
  * `isShowCategoryName` - boolean, default `true`, to show name of category in title of bet
  * `isShowTournamentName` - boolean, default `true`, to show name of tournament in title of bet
  * `shouldCalculateCoef` - boolean, default `false`, to calculate Total odds in Stake sum input
  * `isConvertOutcomeName` - boolean, default `true`,
  * `isShowEventGroup` - boolean, default `false`,
  * `winAmountCalcType` string, of types `['clean', 'full']` default `'clean'`, 
  * `presetBetAmountType` = PRESET_BET_AMOUNT_TYPE.REPLACE,
  * `hasSystemTypes` - boolean, default `false`, Enable system types in betslip
  * `isShowBetterOddsButton` - boolean, default `true`, To show button that realize logic to show better odds
  * `isNullifyStoreAmount` - boolean, default `true`, Clear store sum on Retain button click
  * `shouldClearSuccessCoupon` - boolean, default `false`, Clear coupon if `isShowClearTimeout` enabled
  * `showOneClickBet` - boolean, default `false`, Enable logic to make One Click Bet
  * `isAuthenticationRequired` - boolean, default `true`, 
  * `isNewPresetCoefs` - boolean, default `false`, For AZ partner (`FEP-1053` in Jira) implemented array `[1, 5, 10, 20, 50, 100]`
  * `fastBetAmounts` array of numbers, default `[]`, Ex. `[20, 50, 100]` 
  * `isShowPossibleBets` - boolean, default `true`,
  * `isShowRetainButton` - boolean, default `true`, show button to retain stake
  * `isShowMaxButton` - boolean, default `true`, show button to set max bet
  * `isShowClearTimeout` - boolean, default `false`, show timeout button instead of 'Continue' button
  * `isMbn` - boolean, default `false`, Select in system types MDN
  * `multiBetslipCount` string or number. default `1`, Possibility to enable few 'betslip' instances
  * `showTaxesBlock` - boolean, default `false`,
  * `isAlwaysVip` - boolean, default `false`,
  * `betDoubleConfirmation` - boolean, default `false`,
  * `isPreorderOnly` - boolean, default `false`, Enable betslip only for preorder, display preorder button.
  * `showPredefinedAmounts` - boolean, default `false`. Is Predefined amount buttons enabled.
  * `defaultPredefinedAmounts` array of string, default `[]`. Ex. `["10", "20", "50"]` in favbethr, `["50", "100", "200"]` in favbetcom. Default values in predefined buttons.

-------------------

### BET_SLIP_GLOBAL: 'betslip-global'
* `config`:
  * `tabsConfig`
    * `components` array of components described for BET_SLIP_GLOBAL
    * `defaultTabIndex` number, index of active tab
    * `privateTabs` array of components that described in list and should be available only for User
    * `footerComponents` array of components ids, that will show below in betslip

------------------
### BET_SLIP_LOCAL: 'betslip-local'
* `config`:
  * `tabsConfig`
    * `components` array of components described for BET_SLIP_GLOBAL
    * `defaultTabIndex` number, index of active tab
    * `privateTabs` array of components that described in list and should be available only for User
    * `footerComponents` array of components ids, that will show below in betslip
  
--------------

### MY_BETS: 'mybets'
* `config`:
  * `isShowCategoryName` - boolean, default `true`, Show Category name in bet item
  * `isShowTournamentName` - boolean, default `true`,Show Tournament name in bet item
  * `isShowOddsType` - boolean, default `true`,
  * `isConvertOutcomeName` - boolean, default `true`,
  * `resultViewType` string, one of `['default', 'full']`. Type of view list of mybets
  * `enableCashout` - boolean, default `false`. Show cashout in bet

------------------------
### MULTIPLE_OF_THE_DAY: 'multiple-of-the-day'
Haven't any configs

-----------------

### BETS_SPORT_HISTORY: 'bets-sport-history'
* `config`:
  * `amountFilter`, array of filter object. Ex. `[{"value": "<=10","label": "<10"},{"value": ">=10","label": ">10"}]`.
  * `payoutFilter`, array of filter object. Ex. `[{"value": "<=10","label": "<10"},{"value": ">=10","label": ">10"}]`,
  * `dateFilter`, array on filter objects. Ex. `[{value: '2',label: 'date.todayYesterday'}, {value: '7',label: 'date.for7days'}]`
  * `services` array of string. Ex. `["preMatch","live","mixed"]`

-----------
### BETS_CASINO_HISTORY: 'bets-casino-history'
* `config`:
  * `filter` object. Ex. `{"limit": 10}`. 
    * `limit` page limit
    
-----------------

### BETS_FROM_EXTERNAL: 'bets-from-external'
Haven't any configs

