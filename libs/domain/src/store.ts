import { combineReducers, configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counter/counterSlice';
import authReducer from './features/auth/authSlice';
import readFeedItemsReducer from './features/readFeedItems/readFeedItemsSlice';
import { feedApi } from './features/feed/feedApiSlice';
import { createPersistenceMiddleware } from './middleware/persistenceMiddleware';
import type { Services } from './services';

const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  readFeedItems: readFeedItemsReducer,
  [feedApi.reducerPath]: feedApi.reducer,
});

export function setupStore(services: Services, preloadedState?: Partial<RootState>) {
  const persistenceMiddleware = createPersistenceMiddleware(services);

  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: services,
        },
      })
        .concat(feedApi.middleware)
        .concat(persistenceMiddleware),
  });
}

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
