# Zustand

![](https://raw.githubusercontent.com/pmndrs/zustand/main/docs/bear.jpg)

We've developed a new state management solution based on [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction) library which is meant to replace our Context based solution and provide instruments to improve performance by limiting updates of React components only to specific state changes.

The syntax of new solutions was largely made similar to what we had before, but there's one crucial conceptual change: **we now have to provide explicit selectors when we access store's state**.

Other changes include:

1. Stores are mostly static (singletons) (there's also dynamic store option)
2. Store is a hook itself
3. Reducers are no more
4. Selectors become a completely new formalized concept

This part of guide describes **basic scenarios**, which **should be used on a common basis**. There is also and [Advanced Guide](/static/zustand-advanced.md) which describes way more complex techniques and should only be used for optimization purposes and other specific scenarios. You should NOT start any development with anything from Advanced guide unless you're 100% sure what you're doing.

## Quick Start: How To

### Create Store

To create store you need to:

1. Define unique store name in `STORE_NAMES`(from `@namespace/helpers-store`)
2. Define `initialState` (same format as in our contexts)
3. Call `createHookStore` with name and initial state

Notes:

- No provider is needed
- These are static stores

Example:

```js
// helpers-store/constants
export const STORE_NAMES = {
  SPORTSBOOK: 'SportsbookStore'
  // ...
};

// store.js
const initialState = {
  // ...
};

export const useSportsbookStore = createHookStore(
  STORE_NAMES.SPORTSBOOK,
  initialState
);
```

### Create Actions

To create actions you need to:

1. Create function `actionsCreator` which accepts object with `setState` prop and returns an object with actions
   - Action is an arbitrary function defined as property of this returned object
   - Action can be sync or async and pretty much anything
   - Actual state change is occurred only when calling `setState`
   - All state changes in Zustand are synchronous and changes appear immediately - unlike contexts
   - You can call other actions within an action
   - `setState` shallowly merges its argument to store's state - you don't need to do it manually
   - `setState` besides value can accept a function which produces value, it gets `state` as first argument (the same as React `useState` setter logic)
   - `actionsCreator` also accepts `getState` method which returns whole store state when called. Be aware however if calling this in async actions before `await` since after promise resolution this state could already be outdated. Callback form of `setState` does not have this problem.
2. Call `makeActions` method from `helpers-store` package and pass `actionsCreator` and store hook to create `actions` object, bound to this store instance.

Example:

```js
// actions.js
import { makeActions } from '@namespace/helpers-store';

export const actionsCreator = ({ setState, getState }) => ({
  FETCH_ACTIVE_EVENT: async ({ serviceId, eventId, lang, lineKey }) => {
    const { result: [event] = [] } = await getEvent({
      lang,
      serviceId,
      eventId: Number(eventId)
    });

    actions.SET_EVENT({
      event,
      lineKey
    });
  },

  SET_EVENT: ({ event, lineKey }) =>
    setState((state) => ({
      events: event
        ? {
            ...state.events,
            [event.eventId]: event
          }
        : state.events,
      lines: {
        ...state.lines,
        [lineKey]: {
          ...state.lines[lineKey],
          eventsIds: event?.eventId ? [event.eventId] : []
        }
      }
    }))
});

export const sportsbookActions = makeActions(actionsCreator, useSportsbookStore);
```

### Access Store Data

To access store data we need to call store hook, that we created above, and pass a valid [selector](#selectors).

Format:

```js
const selectedData = useMyStore(selector);
```

### Call Actions

To call actions, bound to static store, you need:

1. Import `actions` from `store` directory of your lib
2. Destructure required actions from `actions` _outside of component_
3. Call action _anywhere in your code_ since it's static

Example:

```js
// useFetchFilter.js
import { advFilterActions } from '../../../../../../storeAdvFilter';

const { FETCH_ADV_FILTER } = advFilterActions;

export const useFetchFilter = () => {
  // ...
  useEffect(() => {
    FETCH_ADV_FILTER({
      lang: language,
      partnerId,
      serviceId: MODE.PRE_MATCH
    });
  }, [isSportsBookAdvFilterEnabled, language, partnerId, role]);
};

// AdvFilter.js
import { advFilterActions } from '../../../../storeAdvFilter';

const { SET_ADV_FILTER_OPENED } = advFilterActions;

export const AdvFilterBare = () => {
  // ...
  useEffect(
    () => () => {
      SET_ADV_FILTER_OPENED(false);
    },
    []
  );
  // ...
};
```

## Selectors

Selector is the only limiting factor that can prevent component from re-rendering when state changes.

### Simple Selectors

Thanks to our enhancements our stores support next types of selectors:

- **string (or number)** - selects single property with this name

  Example:

```js
const categoriesBySportId = useSportsbookStore('categoriesBySportId');
const fifth = useSportsbookStore(5); // actual store doesn't have this but you get the idea
```

- **array (of strings or numbers)** - selects multiple properties by names provided in array. The result is always `object` and equality comparison is [`shallow`](#shallow).

  Example:

```js
const { isEventsLoaded, isFavoritesLoaded } = useSportsbookStore([
  'isEventsLoaded',
  'isFavoritesLoaded'
]);
```

- **function** - a function selector which takes store as argument and produces whatever result you want. The component using this selector is only updated when result of this function changes. _You should use `shallow` if you return object or an array that you created (its reference) inside this function._

  Example:

```js
import { path } from 'ramda';
// ...
const isLoaded = useSportsbookStore(path(['topEventsDataState', 'isLoaded']));
const sports = useSportsbookStore(path(['sports', MODE.IN_PLAY]));
const hasEventsIds = useSportsbookStore(selectHasEventsIds(lineKey));
```

### Complex Selectors

If you need to select something more complex than simple property it is advisable to move this code to standalone selector.

#### Selector Files

Library-wise we have special folder `selectors` inside `store` dir. Each selector is a directory + `index.js` file. Directory is named after selection subject (what you actually select) without any prefixes or suffixes.

Inside file there are (usually) two exports:

- **Pure selector creator** - a function that takes arbitrary arguments (if your selector is dependent on some external values) and return another function which takes store as argument and returns selected data.  
  Its name is formed as 'select' + directoryName.

  NB This selector function can be used in selector composition.

  Example:

```js
import { pathOr } from 'ramda';

export const selectCategoryById = (categoryId, serviceId) =>
  pathOr({}, ['categories', serviceId, 'data', categoryId]);
```

- **A bound selector hook** - a simple hook that calls store hook with pure function selector (above).  
  It is used for consistency, convenience and fixating the need to use (or not) `shallow` for this particular selector.

  This hook is then used in actual components effortlessly.

  Example:

```js
// category/index.js
export const useCategory = (categoryId, serviceId) =>
  useSportsbookStore(selectCategoryById(categoryId, serviceId));

// MyComponent.js
const preMatchCategory = useCategory(categoryId, MODE.PRE_MATCH);
```

#### Local Selector Files

Aside from library-wise, selector may come in handy somewhere locally: let say you have some component that requires some complex selector specific to that component only. In this case you may create selector files/folders right where your component resides - no need to pollute global space with uncommon selectors.

Example: `libs/sports/src/common/Line/selectors.js`

#### Selector Composition

Pure function selectors may be composed as regular functions retaining its atomic update properties. Hook selectors can not be composed - each individual hook selector will be the source of update, if you try.

Example:

```js
// store/selectors
export const selectLineByKey = (lineKey) => path(['lines', lineKey]);

export const useLine = (lineKey) =>
  useSportsbookStore(selectLineByKey(lineKey));

// libs/sports/src/common/Line/selectors.js
import { pipe, prop } from 'ramda';
import { selectLineByKey } from '../../store';

export const selectHasEventsIds = (lineKey) =>
  pipe(selectLineByKey(lineKey), prop('eventsIds'), Boolean);

export const selectHasEventsMarketsIds = (lineKey) =>
  pipe(selectLineByKey(lineKey), prop('eventsMarketsIds'), Boolean);
```

### Advanced Selectors

See [Reselect](/static/zustand-advanced.md#reselect) in Advanced Guide.

## Directory Structure

Regarding new stores our directory structure updates as follows:

<pre style="line-height: 1.2">
├── packageName
│   ├── src
│   │   ├── store                   <- main store 
│   │   │   ├── selectors           <- selectors directory
│   │   │   │   ├── mySelector1
│   │   │   │   │   └── index.js
│   │   │   │   ├── mySelector2
│   │   │   │   │   └── index.js
│   │   │   ├── actions.js
│   │   │   ├── context.js          <- (!) only for dynamic store
│   │   │   ├── index.js            <- re-exports
│   │   │   └── store.js            <- store hook, initialState
│   │   ├── storeAnother            <- another package-level store, same contents as main store
│   │   │   └── ...
</pre>

Dynamic store can be anywhere, not only on package top level, and it has necessary `context.js` file, which static store hasn't.

### `store/index.js`

This file should re-export everything from `actions.js` and `store.js`. All selectors should be re-exported here individually.

Example:

```js
export * from './actions';
export * from './store';

export * from './selectors/category';
export * from './selectors/categories';
export * from './selectors/categoriesByIds';
export * from './selectors/categoriesBySportId';
// ... (more selectors)
```

## Dynamic Store

The stores described earlier were all static - meaning they're created at the moment when JS files load and exist until page unloads. Only one instance of each static store can exist at a time. If we need to created multiple instances of the same store or bind store to component lifecycle (so that store is created when component mounts and destroyed on unmount) - here comes to play the Dynamic Stores.

This is pretty much the same as static store except:

- it's created on component mount
- it uses React.Context to hold its instance reference
- its actions are no longer static and cannot be imported directly but rather should be accessed via hook (similar to what we used with our context stores)

### How to create:

It's similar to [creating static store](#create-store), but with slight differences:

1. Create `store.js` with only `initialState` there.
2. Create `actions.js` similar to static store, but instead of store hook pass empty object to `actionsCreator`  
   Example:

```js
export const advFilterInnerActions = actionsCreator({});
```

3. Create name for store
4. Create `context.js`:
   - call `createDynamicHookStore`, passing `storeName`, `initialState` and `actionsCreator`
   - get `Context`, `Provider`, `useCtxStore` and `useCtxAction` from this method
   - export them with appropriate names - be sure add letters `ctx` to name to distinguish these hooks from static store
   - provide default value for `useCtxAction` - a function that returns static `useActions` from `actions.js` - it's a hack until we have typescript for intellisense to work with useActions hooks  
     Example:

```js
// context.js
import { createDynamicHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { initialState } from './store';
import { actionsCreator, advFilterInnerActions } from './actions';

const {
  Context,
  Provider,
  useCtxStore,
  // NB trick IDE with default value for intellisense to work
  useCtxActions = () => advFilterInnerActions
} = createDynamicHookStore({
  storeName: STORE_NAMES.ADV_FILTER_INNER,
  initialState,
  actionsCreator
});

export const AdvFilterInnerContext = Context;

export const AdvFilterInnerProvider = Provider;

export const useAdvFilterInnerCtxStore = useCtxStore;

export const useAdvFilterInnerCtxActions = useCtxActions;
```

5. Re-exports `context.js` in `store/index.js`
6. Wrap you component with `Provider` above (no props required)
7. Use as static store except you need to call hook to access actions
   Example:

```js
export const BottomButtons = ({ className }) => {
  // ...
  const filter = useAdvFilterInnerCtxStore('filter');
  const inactiveFilter = useAdvFilterInnerCtxStore('inactiveFilter');
  const { RESET_FILTER_SELECTION } = useAdvFilterInnerCtxActions();
  // ...
  const onResetAll = async () => {
    logAction(LOG_ACTIONS.ADV_FILTER_RESET_CLICK, {
      filter: [...filter, ...inactiveFilter]
    });

    const newFilter = [];
    await SAVE_ADV_FILTER({ filter: newFilter });
    RESET_FILTER_SELECTION();
    // ...
  };
  // ...
};
```

Notes:

1. Obviously, this store is only accessible under the tree where its Provider is put.
2. Actual store name will be appended with suffix number to make it unique.

## Devtools

### Redux Devtools

Currently, we use `redux-devtools` as primary means to debug and observe Zustand stores. It's connected via middleware which is already incorporated in `createHookStore` function. **This middleware runs only in client developer build!** So, no production, test or SSR is affected.

In order to use `redux-devtools` you need to install [Chrome Plugin](https://chromewebstore.google.com/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd).

### Hacks

Since each store has methods `getState` and `setState` attached to it directly - you can always assign store to some variable in `window` and access it via console at any moment.

Example:

```js
// store.js
window.useSportsbookStore = useSportsbookStore;

// console
useSportsbookStore.getState();
useSportsbookStore.setState({ someVar: 'someValue' });
```

## API

[//]: # (TODO)

### useBoundStore

#### shallow

When using some selector that creates new object or array inside itself (not the one directly taken from store) it is mandatory to provide different comparison function which will ignore this reference that may be created on each store update.

Example:

```js
import { shallow } from 'zustand/shallow';

const { lines, events } = useSportsbookStore((store) => {
  const { lines, events } = store;
  return { lines, events }; // <- here is where new object is created each time store updates
}, shallow); // here we pass comparison fn as second argument to useStore hook
```

Not all selectors are as obvious in creating new references as this one. One of the most 'popular' is selector that filters out some values from an array in store - this `filter` or similar operations create new reference and hence should be fenced with `shallow`.

Example:

```js
const myEvents = useSportsbookStore((store) => {
  const { events } = store;
  return events.filter((ev) => ev.id === myEventId); // always returns new array reference
}, shallow);
```

But don't overuse `shallow`: it is not needed when returning whole array or object from store without tampering with their references.

Example:

```js
const allEvents = useSportsbookStore((store) => {
  const { events } = store;
  return events; // returns same reference, as in store - no need for shallow
});
```

[Advanced Guide](/static/zustand-advanced.md)
