import { describe, it, expect, vi, beforeEach } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { createPersistenceMiddleware } from '../../../src/middleware/persistenceMiddleware';
import readFeedItemsReducer, {
  markAsRead,
  markAsUnread,
  clearAll,
} from '../../../src/features/readFeedItems/readFeedItemsSlice';
import type { Services } from '../../../src/services';

describe('persistenceMiddleware', () => {
  let mockStorageService: Services['storageService'];
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    mockStorageService = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    };

    const services: Services = {
      apiClient: {} as any,
      storageService: mockStorageService,
    };

    const persistenceMiddleware = createPersistenceMiddleware(services);

    store = configureStore({
      reducer: {
        readFeedItems: readFeedItemsReducer,
      },
      middleware: getDefaultMiddleware => getDefaultMiddleware().concat(persistenceMiddleware),
    });
  });

  it('should persist state when markAsRead is dispatched', () => {
    store.dispatch(markAsRead('item-1'));

    expect(mockStorageService.setItem).toHaveBeenCalledWith('obm_readFeedItems', {
      readItemIds: { 'item-1': true },
    });
  });

  it('should persist state when markAsUnread is dispatched', () => {
    store.dispatch(markAsRead('item-1'));
    store.dispatch(markAsRead('item-2'));
    vi.clearAllMocks();

    store.dispatch(markAsUnread('item-1'));

    expect(mockStorageService.setItem).toHaveBeenCalledWith('obm_readFeedItems', {
      readItemIds: { 'item-2': true },
    });
  });

  it('should persist state when clearAll is dispatched', () => {
    store.dispatch(markAsRead('item-1'));
    store.dispatch(markAsRead('item-2'));
    vi.clearAllMocks();

    store.dispatch(clearAll());

    expect(mockStorageService.setItem).toHaveBeenCalledWith('obm_readFeedItems', {
      readItemIds: {},
    });
  });

  it('should not persist for non-readFeedItems actions', () => {
    store.dispatch({ type: 'some/other/action' });

    expect(mockStorageService.setItem).not.toHaveBeenCalled();
  });

  it('should persist multiple times for multiple actions', () => {
    store.dispatch(markAsRead('item-1'));
    store.dispatch(markAsRead('item-2'));
    store.dispatch(markAsRead('item-3'));

    expect(mockStorageService.setItem).toHaveBeenCalledTimes(3);
  });
});
