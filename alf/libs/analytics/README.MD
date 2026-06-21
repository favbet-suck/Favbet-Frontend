## Analytics
We use one logger on code `logAction` in this function we will send data to correct logger.
How is it working now? - Now we logged data to GoogleAnalytics and NewRelic both as usual.
Some files include only one of methods from logger it's correct.

### How to use Analytics
For example, we need to logger some data after action, `onClick`
- Create event in file `constants/index.js` in section `LOG_ACTIONS`
- import `logAction` and `LOG_ACTIONS` to file(s)
- add onClick function and call `logAction` after success event

e.g. `logAction(LOG_ACTIONS.{EVENT_NAME}, {DATA})`
pay attention that data should be primitive, it's means that we can't use an arrays, an objects in data, only a numbers
and strings

##### Don't forget turn on possibility to track events for QA test
- add `console.log` with the same data as in `logAction`
- add comment for enable this possibility in .env file `TURN_ANALYTIC_LIBS_ON=true`
  General rule: all changes and events in production can do ONLY product owner!

## Amplitude

### General rule: all changes and events in production can do ONLY product owner!

So first of all you need mock `apiKey` to TEST account - `f3da9560de91afde35c640e2f4c42903` (locally or in browser).

Also need enable `TURN_ANALYTIC_LIBS_ON` on your .env file.

#### Config example:
```
"amplitude": {
  "apiKey": "3b5348d8306970ad74a5ce73cdb31915",
  "android": {
    "enabled": false
  },
  "ios": {
    "enabled": false
  },
  "web": {
    "enabled": true,
    "enableUserProperties": false,
    "defaultEvents": {
        "attribution": false,
        "pageViews": false,
        "sessions": false,
        "formInteractions": false,
        "fileDownloads": false,
        "elementInteractions": false    
    },
    "whitelist": [
      {
        "event": "fe.promos.tournament.takepart",
        "guest": false
      },
      {
        "event": "fe.registration.open",
        "guest": true
      }
    ]
  }
}
```

Param `enableUserProperties` activates sending parameters - `vip_status`, `age`, `gender`, `platform_details`, `zone_id`, `affiliate_id` for an unverified user. 

Also `zone_id` and `affiliate_id` send after registration.

Param `defaultEvents` have few configuration for default Amplitude events which automatically tracking by Amplitude SDK.

For adding new event, you should add it in `whitelist`. Parameter `guest` allows you to send this event for a guest.
Also need add new constant with event name in `LOG_ACTIONS`. All front-end events should start from `fe.` like `REGISTRATION_OPEN: 'fe.registration.open'`.

#### useGetAmplitude()

A memoized hook that processes Amplitude configuration settings and returns the appropriate Amplitude instance along with configuration flags.

Return Properties:

`amplitude` - return Amplitude SDK instance or null if `enabled` config is false                                                             
`isUserPropertiesEnabled` - return true if `enabled` and `enableUserProperties` configs both true

#### Example of Amplitude event:
```
const logAmplitude = useLogAmplitude();

logAmplitude({
  actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
  attributes: {
    entry_point: 'menu',
    verified: !isNotVerified,
    deposit_limits_set: !isNeedSetupLimits
  },
  isMatchPath: true,
  additionalRoutes: {
    profile: profilePage,
    cybersport: cyberSport,
    games: [gameLauncher, gamePreview, casinoLobby, pinnacle]
  }
});
```

You can see attributes required for this event. 

`isMatchPath` - matching current pathname with general and additional routes and set `section_name` in attributes.

`isMatchSection` same for `section_open` param.

After sending event you can see it in Amplitude account or network.

#### Additional links:
https://app.amplitude.com/analytics/favbettest - test account.
https://app.amplitude.com/analytics/favbetua - prod account.
https://wiki.betinvest.work/spaces/FE/pages/152718523/Amplitude+Analytics - documentation.
https://amplitude.com/docs - docs by Amplitude.
