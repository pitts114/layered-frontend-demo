import type { Middleware, AnyAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { Services } from '../services';

const STORAGE_KEY = 'obm_readFeedItems';

export const createPersistenceMiddleware = (services: Services): Middleware<{}, RootState> => {
  return store => next => action => {
    const result = next(action);

    // Listen for readFeedItems actions
    if (typeof action === 'object' && action !== null && 'type' in action) {
      const actionWithType = action as AnyAction;
      if (actionWithType.type?.startsWith('readFeedItems/')) {
        const state = store.getState();
        // Persist the readFeedItems state to storage
        services.storageService.setItem(STORAGE_KEY, state.readFeedItems);
      }
    }

    return result;
  };
};
