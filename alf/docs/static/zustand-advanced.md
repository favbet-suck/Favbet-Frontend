# Zustand - Advanced Guide

:bulb: Everything from this guide is not intended for everyday use, only if you need to perform some optimizations or working with SSR - this guide would help. It's not needed to use anything of this when created new store.

## Reselect

> ~~Divide~~ Select and Conquer

[Reselect](https://reselect.js.org/) is a powerful library created for redux to memoize selectors. Its purpose is not to prevent render, but to prevent recalculations of the selector itself if the said selector is particularly heavy (and this actually can be the case).

We incorporated Reselect into our stores, so we can benefit both from zustand flexibility and reselect memoization. However, API for reselect usage is slightly different from usual store accessor.

I recommend familiarizing yourself with reselect by reading its docs because our implementation is based on its API and syntax.

### Reselect: Create Store

To use reselect we first must create specific store hook. It is created by wrapping existing store hook with `createUseSelector` util. No extra arguments are required:

```js
export const useSportsbookSelector = createUseSelector(useSportsbookStore);
```

> The logic behind `createUseSelector` is to properly combine static nature of Reselect's memoization cache and React hooks' cache. To put it simple, if you create memoized selector and call it twice with the same arguments from different places - memoized cache will be rewritten each time and cached value will never be used. Thus, we needed to create special wrapper which takes **selector creator** and stores created memoized selector in each individual render tree (in React ref). The other solution was to increase memoize cache on reselect to be >1, but that would come with significant drawbacks: cache performance is lower because LRU cache is checked on each access; cache size is something we should pick literally out of thin air; and, finally, this could lead to over-(ab)use of reselect selectors. So we decided to keep simple selectors and reselect - separated.

### Reselect: Create Selector

Like with regular selectors - we create the same directory and index.js file which contains pure selector-creator function and a hook to use this selector.

We create selectors by introducing _selector creator_ function, which may take additional arguments if your selector depends on them. Even if selector doesn't accept any arguments - interface remains the same (for the sake of consistency). Example:

```js
export const selectCategoriesBySportId = (sportId, serviceId) =>
  createSelector(
    pathOr([], ['categoriesIdsBySportId', sportId, serviceId]),
    (state) => state.categories ?? {},
    (categoryIds, categories) =>
      categoryIds
        .map((categoryId) => categories[serviceId]?.data[categoryId])
        .filter(Boolean)
  );
```

The main difference here is `createSelector` function from `reselect` which creates memoized selector when called. It's interface can be viewed [here](https://reselect.js.org/api/createSelector). In short, we provide a list of functions to `createSelector`, the last of which works as a _result selector_, which takes results of all previous functions as arguments. All functions prior to last are called _input selectors_ and take store as single argument.

In the example above input selectors are:

- `pathOr([], ['categoriesIdsBySportId', sportId, serviceId])` - produces categoryIds
- `(state) => state.categories ?? {}` - produces categories

and result selector is:

```js
(categoryIds, categories) =>
  categoryIds
    .map((categoryId) => categories[serviceId]?.data[categoryId])
    .filter(Boolean);
```

Accepts `categoryIds, categories` produced by input functions.

:bulb: _When store updates and none of the results of the input functions changes - result function does not recalculate at all._ This means you should put heavy calculations inside result function, not input functions.

:bulb: Result of calling `createSelector` is a **pure** function that accepts store and returns selected data.

:bulb: We can use any pure function as input function. This means **we can use reselect selectors as input functions in another selectors** with theoretically no depth limit. We only need to construct our input selector at the same time as main selector is constructed. See example (artificial) below:

```js
// 1-level selector with reselect
export const selectCategoriesByIds = (categoryIds, serviceId) =>
  createSelector(
    (state) => state.categories ?? {},
    (categories) =>
      categoryIds
        .map((categoryId) => categories[serviceId]?.data[categoryId])
        .filter(Boolean)
  );

// 2-level selector which uses another reselect selector as input
export const selectCategoriesByIdsSportId = (categoryIds, sportId, serviceId) =>
  createSelector(
    pathOr([], ['categoriesIdsBySportId', sportId, serviceId]),
    selectCategoriesByIds(categoryIds, serviceId),
    (categoryIds, categories) =>
      categoryIds
        .map((categoryId) => categories[serviceId]?.data[categoryId])
        .filter(Boolean)
  );
```

Note here that we simply copied `selectCategoriesBySportId` and added new param to also filter by categoryIds. But because we already had selector for categoryIds, we used it to select categories instead of our simple selector.

Also note that `selectCategoriesByIds(categoryIds, serviceId)` is called at the same time when `selectCategoriesByIdsSportId` is called: this ensures all cache instances are created at the same time and tied to each other.

### Reselect: Use Selector

To use reselect selector from above we must use our special store hook we created earlier and store it as a standalone hook similar to regular selectors.

:warning: **Note that this hook's interface differs from simple selector hook: we do not call selector directly with arguments but pass them separately and arguments are passed as an array.**

```js
export const useCategoriesByIds = (activeCategoriesIds, serviceId) =>
  useSportsbookSelector(
    selectCategoriesByIds, // <- reselect selector creator
    [activeCategoriesIds, serviceId], // selector arguments
    shallow
  );
```

Now that selector hook is ready its usage does not differ from regular selector's hook usage:

```js
const activeCategories = useCategoriesByIds(activeCategoriesIds, serviceId);
```

So while there's a bit of complexity under the hood, actual usage of selectors is as simple as it could be.

## Static Methods

> Access state in non-reactive way.

Because store under the hood is actually a simple observer it has its methods exposed for direct manipulation. These are not common scenarios, however, some of these might actually come in handy. Also, these are somewhat unusual for react-like data flow so read carefully before using any of this.

Static methods can be accessed directly from hook reference _without calling it_:

```js
const sportsbook = useSportsbookStore.getState();
```

For [Dynamic Stores](/static/zustand.md#dynamic-store) to access static methods you need first to access context holding this store and then get the methods. Note that accessing the context holding dynamic store without accessing the store itself does not trigger rerender. Example:

```js
const { useStore: useAdvFilterInnerStore } = useContext(AdvFilterInnerContext);
const { filter: existingFilter } = useAdvFilterInnerStore.getState();
```

### getState

Calling `getState` on a hook will get you all store's state at the moment of a call.

:warning: **Getting state this way will NOT trigger component update in any way!**

Thus, this may be useful to actually prevent unnecessary updates of a `useEffect` hook while still having actual data when update triggers. This may prevent endless updates if you change same data that you read inside useEffect. For example:

```js
// libs/sports/src/components/AdvancedFilter/components/AdvFilter/hooks/useSetFetchedFilter/index.js
export const useSetFetchedFilter = () => {
  const advFilter = useAdvFilterStore('advFilter');
  const advFilterSports = useAdvFilterStore('advFilterSports');
  const { useStore: useAdvFilterInnerStore } = useContext(
    AdvFilterInnerContext
  );
  const { SET_FILTER_SELECTION } = useAdvFilterInnerCtxActions();

  useEffect(() => {
    // get current filter
    const { filter: existingFilter } = useAdvFilterInnerStore.getState();
    // ...
    // update current filter
    SET_FILTER_SELECTION({
      filter,
      inactiveFilter,
      selectedSportId
    });
  }, [SET_FILTER_SELECTION, advFilter, advFilterSports]);
};
```

Note in this example how we get current `filter` from store and update it in the same effect. If we had taken this `filter` the reactive way from hook above `useEffect` we'd had our effect updating infinitely in endless loop. This technique allowed us to overcome this problem while still preserving the `rules of hooks`.

### setState

Static `setState` can be call to trigger state update.

:bulb: All [static actions](/static/zustand.md#create-actions) that you import are made using this very `setState`: it's passed to `actionsCreator` with a store hook which is destructured into `setSatte` and `getState`.

There aren't any other common scenarios for its usage, however, so it's up to your discretion and imagination.

### subscribe

`subscribe` allows you to subscribe to store updates in non-reactive way. It accepts a function as a callback which will be called with whole state arg each time store updates. `subscribe` returns `unsubscribe`. To make it clear: this event will not trigger any component updates even if you called `subscribe` inside a component. You may trigger component update manually inside this callback.

We also have `subscribeWithSelector` attached to our stores, so `subscribe` API looks like this:

```
subscribe(selector, callback, options?: { equalityFn, fireImmediately }): Unsubscribe
```

This may be useful for some very advanced use cases like creating calculated selector from multiple stores while keeping updates only from this selector's result. It's not recommended for general use.

## SSR

> The Realm Where State Does Not Exist

Since Zustand stores differ from React contexts we had to make some updates to SSR handling.

:warning: **[Dynamic stores](/static/zustand.md#dynamic-store) are still not supported on SSR**: we can't fill them with required data on server and can't hydrate them back on client - they'll have default initial state.

### Changes

- All Zustand store instances during server render are stored in `httpContext`.
- `httpContext` now has all its keys listed as constants (like local storage or session storage). See `libs/helpers-store/src/constants/index.js` file.
- All stores' initialState, which we need to update on server, must be stored in `httpContext` under `HTTP_CONTEXT_KEYS.INITIAL_STATE` key _before rendering_. It's an object containing each store's initialState under its store's name (taken from `libs/helpers-store/src/constants/index.js`). See example:

  ```js
  // libs/ssr/src/utils/markup/index.js
  const initialStoresState = {
    [STORE_NAMES.PROMOTIONS]: promotionsStore
  };
  httpContext.set(HTTP_CONTEXT_KEYS.INITIAL_STATE, initialStoresState);
  ```

  - Putting store's initial state to `httpContext` this way will make sure stores are initialized with this data.
  - If data is absent - default initialState will be taken.
  - All Zustand stores on server will be initialized _lazily during render_ on first access and will store its reference inside `httpContext`.
  - All zustand stores will look up its initialState on server this way.

- Collected stores' state is passed to client as `initialStoresState` object with same store names:
  ```js
  // libs/ssr/src/utils/markup/index.js
  `window.initialStoresState = ${JSON.stringify(initialStoresState)}`;
  ```
- On client, during hydration, we cannot simply initialize stores from `window.initialStoresState` directly since at the moment this arrives to client stores are already created. Because of this, stores are now initialize in `loadApp` right after data load complete and before starting hydration:

  ```js
  // libs/helpers/src/utils/loadApp/index.js
  const startHydrateReact = () => {
    initZustandStoresFromSsr();

    hydrateRoot(
      container,
      <AppWrapper initialPageConfig={window.pagesBatch?.configs || {}} />
    );
  };
  ```

  See more implementation details in the file above and in related commit 'UA-6882 [Zustand] Add SSR support'.

- When hydration on client started it's already safe to access `window.initialStoresState`: if it's not there it will never arrive.

### `setInitialState`, `getInitialState`

New methods have been implemented on our Zustand stores. These methods are designed exclusively to work with SSR: both server rendering and hydration on client.

:warning: **DO NOT use these methods anywhere outside SSR!** 

**Server Render:**

The stores on server are designed in a way that you won't need to manually set any data to them: they're lazily initialized on first access and thus, the data can be prepared BEFORE stores are created. This eliminates the need to call `.setState()` on server side. If by any chance you need to set state on server directly, you should use `.setInitialState()` for that matter.

**Client hydration:**

Currently, all client stores are initialized during hydration using `.setInitialState()` call before render. This ensures that hydration is done with the same data it was rendered on server and is not affected by state changes that may occur on client DURING hydration. Therefore, the system is set and at the moment no special action is required for hydration.
