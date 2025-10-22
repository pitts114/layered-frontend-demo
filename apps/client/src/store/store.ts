import { setupStore } from '@obm/domain';
import type { Services, ReadFeedItemsState } from '@obm/domain';
import { apiClient } from '../services/apiClient';
import { localStorageService } from '../services/localStorage';

const services: Services = {
  apiClient,
  storageService: localStorageService,
};

// Load persisted read feed items from localStorage
const persistedReadItems = localStorageService.getItem<ReadFeedItemsState>('obm_readFeedItems');

const preloadedState = persistedReadItems
  ? { readFeedItems: persistedReadItems }
  : undefined;

export const store = setupStore(services, preloadedState);
