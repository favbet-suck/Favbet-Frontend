# Alf frontend mono repository

### Start SSR project 
- go to alf folder
- yarn
- cd packages/${folder}
- yarn ssr (by default, the application is started at http://localhost:3000/)

### Start SSR project with Redis server locally

#### Locally, the project is started without a Redis server, if you want to run SSR project with Redis server locally, you need:

- brew install redis
- brew services start redis
- go to alf folder
- yarn
- cd packages/${folder}
- add the TURN_ON_LOCAL_REDIS=true variable to the `.env.development` file
- yarn ssr (by default, the application is started at http://localhost:3000/)

### Environment Variables

#### Required Variables 
- `SSR_ENABLED` | (boolean) If `true`, it enables hydration for the APP if the app is started via the `yarn ssr` command.
- `SSR_PROXY_TARGET` | (value for example `https://tm2.prod.bid/adm-gw01`) Link to the CMS from which need to get data for hydration APP.
- `IS_SSR_PROXY_ENABLED` | (boolean, for `development`-mode by default `true`)) If `true`, redirects requests to the specified URLs and configures their processing before they reach the actual server at those URLs.

#### Optional Variables

- `LOG_LEVEL` | (by default `info`) defines the level of logging in the application. It is used to set the importance level of messages that will be logged.  Available values, `info`, `debug`, `error`.
- `SSR_REDIS_PORT` | (by default `6379`) defines the port for connecting to the Redis database.
- `SSR_REDIS_HOST` | (by default `localhost`) defines the host (address) to connect to the Redis database.
- `MAX_CACHE_DIFF_MINUTES` | (by default `240`) the maximum time of saving the prepared data in the cache.
- `VALID_CACHE_DIFF_MINUTES` | (by default `10`) specifies the duration during which cached data is considered valid and can be used. If data is requested within this period (within 10 minutes of being stored in Redis), it will be retrieved from the cache. However, if data is requested after the validity period has ended (more than 10 minutes later), it will still be returned, but simultaneously the cache will begin updating with new data.
- `TURN_ON_LOCAL_REDIS` | (boolean, for `development`-mode by default `true`)) If `true`, the SSR server works in connection with the Redis server (how to install and run the Redis server locally, read in `Start SSR project with Redis server locally`).

### Caching in SSR (Server-Side Rendering)

#### Function `getCachedItemFromCache` (Variant 1: Synchronous Caching)

**Parameters:**
- `key`: Key for identifying cached data in Redis.
- `load`: Function called to load new data if data in cache is outdated or absent.
- `requestUrl`: URL used for tracking in logs.
- `maxAge`: Maximum duration for data to remain in cache (defaults to `global.MAX_CACHE_DIFF_MILLISECONDS`).

**Functionality:**
1. Checks for the presence and validity of cached data with the specified key.
2. If the cache is outdated or absent, and no loading process (`isLoad`) is ongoing:
  - Initiates a synchronous data loading process through `load()`.
  - Writes data into the cache with updated validity time after successful loading or an error.
3. Returns `null` and the loading status (`cacheIsLoad`) if data is already loading or the cache is empty.
4. Returns cached data if it exists and is valid.

#### Function `getCachedItemFromCacheAsync` (Variant 2: Asynchronous Caching)

**Parameters:**
- `key`: Key for identifying cached data in Redis.
- `load`: Function called to load new data if data in cache is outdated or absent.
- `maxAge`: Maximum duration for data to remain in cache (defaults to `global.MAX_CACHE_DIFF_MILLISECONDS`).

**Functionality:**
1. Checks for the presence and validity of cached data with the specified key.
2. If the cache is outdated or absent, and no loading process is ongoing:
  - Initiates an asynchronous data loading process through `load()` with an expected completion.
  - Writes data into the cache with updated validity time after successful loading or an error.
3. Returns newly obtained data after loading through `load()`.
4. Returns cached data or waits for the completion of the `resolveData()` function's promise and returns cached data.


### SSR work logic

The server has just started, the user is trying to access the URL (which is not a static file), we get to the `languageDefinition` function, in order to skip the user, we need `siteSettings`, they are loaded using `Caching Variant 1`, the first time we only trigger loading `siteSettings` from `Caching Variant 1` (downloading takes place under the hood) we get `null` and return `default HTML(without hydrated content)` to the user.
The next time the user tries to access the URL, we again go to the `languageDefinition` function, having `siteSettings` that we got from `Caching Variant 1`, we check whether the language in the URL is correct, if the language is not correct, we redirect to the URL with the correct language. Also at this stage we check if the current URL === `/` and if the current URL === `siteSettings.generalRoutes.lobby`, if not we redirect to the lobby page with `siteSettings`.
In the event that the checks for the validity of the language and the correct URL (if the URL === `/`) are passed, we get to another function `sendMarkup()` (`Caching Variant 1`), which loads the data and forms `hydrated HTML` from it. For the first time, we trigger data loading and hydration by the corresponding URL (data caching is performed using a special key consisting of `currentURL`+`deviceFormFactor`+`countryId`+`isIOS`) and, without waiting for the completion of data loading, we return `default HTML`.
The next time the user tries to access the URL that is already in the cache (all other parameters that make up the key) match, the user will receive `hydrated HTML`.

Learn more about the function `sendMarkup`, it loads `batch`, `seoBatch`, `translations`, `promo` (if this is a promo page), these requests are cached using `Caching Variant 2`, snippets are also loaded (they are not cached). After receiving all the necessary data, HTML hydration is performed, data that was used for hydration by a special key (`currentURL`+`deviceFormFactor`+`countryId`+`isIOS`+`formattedDate`) is also recorded in the cache, translations are also recorded in the cache by the key `/translations/${language}`. Then the function returns `hydrated HTML`.
In `hydrated HTML` there is a script that will download the data used for hydration, using a special key, then the frontend will write them to its stores.


### Endpoints for receiving information and managing the server:

- `/change-cache-time/max-cache-diff-minutes/:maxCacheDiffMinutes/valid-cache-diff-minutes/:validCacheDiffMinutes/x7b4gfh2kjhwdsv82c-3fwvdfew` - the endpoint sets a new cache time for the maximum cache time (:maxCacheDiffMinutes), and maximum data validity time(:validCacheDiffMinutes)
- `/get-cache-item-count/x7b4gfh2kjhwdsv82c-3fwvdfew`- returns the number of cached items at the given time, also returns the keys of the cached data and the cache time.
- `/invalidate-cache-x7b4gfh2kjhwdsv82c-3fwvdfew` - deletes all caches from Redis Server
- `/invalidate-cache-by-key-dfh34tt5ykjhwdsv82c-3fwvdfew?key=cachedUrl/en_sports_desktop_` - deletes one key from the Redis Server cache, in this case the key name is `cachedUrl/en_sports_desktop_`. You can also delete several keys by specifying them with a comma, for example `?key=cachedUrl/en_sports_desktop_,cachedUrl/en_sports_mobile_`
- `/on-off-ssr-xsviubv7w8f234r32bc8b-3fwvdfew?newState=false` - disables hydration, the server will return only `default HTML`. Passing `?newState=true` will enable hydration.
- `/level/:level/x7b4gfh2kjhwdsv82c-3fwvdfew` - endpoint changes logging level (:level), logging levels `info`, `debug`, `error` are available
- `/cpu-load` - shows the level of load on the processor in %.
- `/healthcheck` - used to check the health of the server.


### How to add a new page for SSR hydration?

Go to the hook `libs/layout/src/components/Page/hooks/usePageShouldBeHydrate/index.js` you need to add a new `path` to the `paths` array, after that the page should start to hydrate on the server side.


### Where can you view logs for a TM2 partner?

Link on prod logs - `https://kibana.tm2.prod.bid/app/discover#/?_g=(filters:!(),refreshInterval:(pause:!t,value:0),time:(from:now-15m,to:now))&_a=(columns:!(_source),filters:!(),index:e45a5660-6cda-11ee-b104-b94a365a5ae1,interval:auto,query:(language:kuery,query:''),sort:!())`

Link on prev logs = `https://kibana.tm2.prod.bid/app/discover#/?_g=(filters:!(),refreshInterval:(pause:!t,value:0),time:(from:now-15m,to:now))&_a=(columns:!(_source),filters:!(),index:e624a480-61b5-11ee-bcc4-4b5faab637b6,interval:auto,query:(language:kuery,query:''),sort:!())`


### Where can you view analytics of SSR work for a TM2 partner?

Link on prod analytics - `https://grafana.betinvest.work/d/a164a7f0339f99e89cea5cb47e9be617/kubernetes-compute-resources-workload?orgId=1&refresh=10s&var-datasource=k8s.tm2.prod&var-cluster=&var-namespace=alf-tm2&var-type=deployment&var-workload=gyzyl-green&from=now-24h&to=now`

Link on prev analytics = `https://grafana.betinvest.work/d/a164a7f0339f99e89cea5cb47e9be617/kubernetes-compute-resources-workload?orgId=1&refresh=10s&var-datasource=k8s.tm2.prod&var-cluster=&var-namespace=alf-tm2-prev&var-type=deployment&var-workload=gyzyl-ssr-green&from=now-24h&to=now`


### Running the server locally in a docker container for load testing:

- install the latest version of "Docker Desktop" and run it.
- go to alf folder
- go to the `docker-compose.yml` file, instead of `gyzyl`, enter the folder name of your project.
- yarn
- cd packages/${folder}

#### Be sure to specify the following variables in the .env file:

- PROXY_TARGET | same as in the `.env` file
- PROXY_TARGET_SOCKET | same as in the `.env` file
- PROXY_DOMAIN | value should be `localhost`
- IS_SSR_PROXY_ENABLED | value should be `true`
- MAX_CACHE_DIFF_MINUTES | same as in the `.env.development` file
- VALID_CACHE_DIFF_MINUTES | same as in the `.env.development` file
- SSR_REDIS_HOST | value should be `redis`

#### Next steps:
- yarn build
- yarn ssr:prod-build
- cd ../../
- docker-compose up
- your server has been successfully started, go to the link `http://localhost:3000`.

### How to view charts while the server is running from a docker container

#### After running the server locally in the docker container, to view charts you need:

- go to the Docker Dashboard by opening the Docker Desktop window.
- select your container under `Containers`.
- click on the `Show charts`(https://prnt.sc/zdEuFzPgs72-) button, the `Container CPU usage` and `Container memory usage` charts are available to you(https://prnt.sc/9h9Bpm8zgfVy)

### Load testing

#### load testing with autocannon

- start server
- cd libs/ssr/src
- configure the `autocannon.js` file if necessary
- node autocannon

#### load testing with self-written fictions

For example function for cyclic execution of requests to the specified URLs, on the server side it forces to create and write new unique URLs to the cache

const fetchDataLoop = async () => {
    for (let i = 0; i < 10000; i++) {
        try {
            await fetch('/en/sports/sport/chess/');
        } catch (error) {
            console.error(error);
        }
        try {
            await fetch(`/en/${Math.round(Math.random() * 1000000)}`);
        } catch (error) {
            console.error(error);
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
};
(async () => {
await fetchDataLoop();
})();
