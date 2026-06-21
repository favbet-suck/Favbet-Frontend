TODO: Rewrite tests

## Games

- [Context](#context)
- [Components](#components)
  - [Casino](#casino)
  - [CasinoDetails](#casinodetails)
  - [CasinoLaunchRedirect](#casinolaunchredirect)
  - [GamePlay](#gameplay)
  - [GamesListWidget]()
  - [InstantGame](#instantgame)
  - [Jackpot](#jackpot)
  - [Launcher](#launcher)
  - [ProviderGames](#providergames)
  - [ServiceLauncher](#servicelauncher)

### Zustand GamesStore

`GamesStore` - store with most casino info. fields:

- `feeds` - object, with loaded feeds from CMS. each feed has categories list, platform, providersGames, providersIds, gamesIds and a loading state. Note that for PLEX logic there is isCategoriesLoaded, isCategoriesLoading, isProvidersLoaded, isProvidersLoading. In the case of FEED, there is only isLoading / isLoaded.
- `games` - object, with all games, shared between all casino tabs. each feed might add new games.
  - `data` - objects with games
  - `launchIdToGameId` - object with mapping launch game id to game id
- `providers` - object with loaded providers info;
  - `data` - providers info
  - `serviceIdToProviderId` - mapping provider service id to provider id
- `favorites` - object with favorites games, mapped by `favoritesRequestEntityName` from casino settings. each object in favorites has `ids` field with games ids and isLoaded param. favorites list fetched from BE side.
- `recentlyPlayed` - object with recently played games, mapped by `suggesterServiceEntityName` from casino settings. each object in favorites has `ids` field with games ids and isLoaded param. games list fetched from BE side;
- `recommendedGames` - object with recommended games, mapped by `suggesterServiceEntityName` from casino settings. each object in favorites has `ids` field with games ids and isLoaded param. games list fetched from BE side;
- `isCmsPragmaticLiveDataLoaded` - param that indicated that pragmatic live data loaded. used for fetching additional info for pragmatic provider in live casino.
- `jackpots` - object with general / provider jackpots info (not favbet jackpot), where key is jackpot type and value is jackpot data;

### JackpotsStore

`JackpotsStore` - store with favbet jackpot info:

- `jackpots` - jackpots info with amounts / currency / etc. info updated with some with interval form socket;
- `totalJackpot` - total jackpot sum, calculated from received `jackpots`;
- `games` - loaded games from CMS. only games from won jackpots are fetched to display their names / provider names;
- `ids` - jackpots ids in correct order;
- `jackpotWin` - win object, received from BE side in socket, usually while user's at game page, but sometimes can be received on looby (after user just left the game page) due to delays on BE side. also FE side might ask for won jackpots after each login / on casino lobby with some delay (if such logic enabled) - such jackpots also will be set into this field. this logic is located in useCheckInHouseJpWinsWithDelay / useShowInHouseJpWinNotificationInLobby hooks.

### Components

#### Casino

Basically it's a Casino Lobby - draws filters, jackpots, games list for casino lobby, categories & providers pages.

- `type` - _casino-games_,
- `config`:
  - `casinoType`: on of casino types, for now casino / casinoLive / instantGames;
  - `placeholderImage`: img for games placeholder, not used after light/dark themes. use static files in each package for now for this. but need to crate a new placeholderImageDark field on CMS;
  - `defaultFeed`: default feed to use if no segmented feed found.
  - `categoryLogos`: logos for custom categories (that not mentioned in feed categories) such as favorites / lobby category / recently played
  - `showSearch`: bool, show search field;
  - `showLobbyCategory`: bool, show lobby category;
  - `showFavoritesCategory`: bool, show favorites category;
  - `favoritesPlaceholderImage`: placeholder for favorites category if no games yet in category'
  - `showProviders`: bool, show providers filter;
  - `showRecentlyPlayedCategory`: bool, show recently played category;
  - `positionRecentlyPlayedCategory`: position for recently played category in lobby;
  - `recentlyPlayedPlaceholderImage`: not used for now;
  - `showRecommendedCategory`: bool, show recommended category;
  - `segmentedFeeds`: array of objects with segments info and feed name param if user matches given segments. if no segmented feed found - `defaultFeed` is used;
  - `showInhouseJackpot`: bool, whether to show in house jackpot;
  - `inhouseJackpotImage`: img for in-house jackpot banner, which is shown on mobile / tablet devices. so no point to set for desktop;
  - `showJackpotTickers`: bool, whether to show provider jackpot sums in the bottom of games blocks;
  - `jackpots`: provider jackpots settings ;
  - `showAnimation`: not used for now;
  - `showTags`: bool, whether to show game tags like "new" / "hot" / etc on games blocks;
  - `showProvidersTags`: whether to show tags for providers;
  - `showGameNames`: bool, whether to show game names on game blocks;
  - `promotionsURL`: link for "promotions" button;
  - `categoriesRows`: rows amount settings for individual categories;

#### CasinoLaunchRedirect

Component that provide redirects before game launch using url parameters

- `type` - _casino-launch-redirect_

#### GamePlay

Component that draws game frame & suggested games

- `type` - _casino-play_,
- `config`:

  - `showBackgroundImage`: bool, whether to show game background image. image taken from "gamePageBgImage" in game settings;
  - `showBackgroundColor`: bool, whether to show game background color. image taken from "gamePageBgColor" in game settings;
  - `showDescriptionTranslation`: bool, whether to show game description translation under the game. value taken from "descriptionTranslationKey" in game settings;
  - `showDescriptionSnippet`: the same as with showDescriptionTranslation but "descriptionSnippetId" is taken from game settings;
  - `showInhouseJackpot`: bool, whether to show in-house jackpot on the right side of the game;
  - `casinoType`: casino type;
  - `placeholderImage`: not used;
  - `defaultFeed`: default feed (more info in Casino component);
  - `segmentedFeeds`: segmented feeds (more info in Casino component);
  - `promotionsURL`: link for "promotions" button;

#### InstantGame

Launch random game from list in config

- `type` - _instant-game-launcher_
- `config`:
  - `games` - array, games list (item example `{"gameCode": "betinvest_games_fruit3","provider": "crazy-guys-games"}`)

#### Launcher

Launch game from url parameters

- `type` - _game-launcher_
- `config`:
  - `showInhouseJackpot` - bool, whether to show in-house jackpot on the right side of the game;
  - `casinoType` - casino type;

#### ProviderGames

Component that draws list of provider games excepting games from `excludeGameCodes` list

- `type` - _provider-games_
- `config`:
  - `provider` - string, provider idt
  - `excludeGameCodes` - array, list of games that shouldn't be visible (e.g. `["aviator", "aviator-mobile"]`)
  - `casinoType` - casino type;

#### ServiceLauncher

Launch game as service (e.g. keno, lottery)

- `type` - _casino-game-container_
- `config`:
  - `gameCode` - string, CMS game idt
  - `provider` - string, provider idt
  - `hasDemoSupport` - bool, does game support demo mode (default `false`)
  - `launchGameId` - bool, launch game id;

#### Jackpot

Provider / In-house Jackpots Components.

Provider jackpots:

##### JackpotByProvider

Component gets data about jackpot by `providerId` from `config` and draw a `LocalizedLink` to `link` from `config` with several counters inside.

In-house jackpot:

##### JackpotInHouseInBanner

In-house Jackpot block with counters. used on the right side of banner on casino pages.

##### JackpotInHouseInGame

In-house Jackpot block with counters. used on the right side of game on game page.

##### JackpotInHouseMobile

Mobile banner, used on mobile / tablet in casino lobby.

##### InHouseJackpotWinMessage

In-house Jackpot win message. used on game page. Overlays game in the top, if jackpot win was triggered.

##### JackpotInGameToggleBlock

Small block used on the right side of the game on game page on desktop to show/hide `JackpotInHouseInGame` component
