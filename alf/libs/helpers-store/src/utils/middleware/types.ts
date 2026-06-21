import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';

type Persist = typeof persist;
type SubscribeWithSelector = typeof subscribeWithSelector;
type DevTools = typeof devtools;

export type Middleware = Persist | SubscribeWithSelector | DevTools;

export type MiddlewaresList = [Middleware, unknown][] | null;
