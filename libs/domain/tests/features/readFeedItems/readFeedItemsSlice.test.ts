import { describe, it, expect } from 'vitest';
import readFeedItemsReducer, {
  markAsRead,
  markAsUnread,
  clearAll,
  selectIsItemRead,
  selectReadItemIds,
  selectReadItemCount,
  type ReadFeedItemsState,
} from '../../../src/features/readFeedItems/readFeedItemsSlice';
import type { RootState } from '../../../src/store';

describe('readFeedItemsSlice', () => {
  const initialState: ReadFeedItemsState = {
    readItemIds: {},
  };

  describe('reducers', () => {
    it('should return the initial state', () => {
      expect(readFeedItemsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle markAsRead', () => {
      const actual = readFeedItemsReducer(initialState, markAsRead('item-1'));
      expect(actual.readItemIds).toEqual({ 'item-1': true });
    });

    it('should handle markAsRead for multiple items', () => {
      let state = readFeedItemsReducer(initialState, markAsRead('item-1'));
      state = readFeedItemsReducer(state, markAsRead('item-2'));
      state = readFeedItemsReducer(state, markAsRead('item-3'));

      expect(state.readItemIds).toEqual({
        'item-1': true,
        'item-2': true,
        'item-3': true,
      });
    });

    it('should handle markAsRead for already read item (idempotent)', () => {
      let state = readFeedItemsReducer(initialState, markAsRead('item-1'));
      state = readFeedItemsReducer(state, markAsRead('item-1'));

      expect(state.readItemIds).toEqual({ 'item-1': true });
    });

    it('should handle markAsUnread', () => {
      const stateWithRead: ReadFeedItemsState = {
        readItemIds: { 'item-1': true, 'item-2': true },
      };

      const actual = readFeedItemsReducer(stateWithRead, markAsUnread('item-1'));
      expect(actual.readItemIds).toEqual({ 'item-2': true });
    });

    it('should handle markAsUnread for non-existent item (no-op)', () => {
      const actual = readFeedItemsReducer(initialState, markAsUnread('item-999'));
      expect(actual.readItemIds).toEqual({});
    });

    it('should handle clearAll', () => {
      const stateWithRead: ReadFeedItemsState = {
        readItemIds: { 'item-1': true, 'item-2': true, 'item-3': true },
      };

      const actual = readFeedItemsReducer(stateWithRead, clearAll());
      expect(actual.readItemIds).toEqual({});
    });
  });

  describe('selectors', () => {
    const mockState: RootState = {
      readFeedItems: {
        readItemIds: { 'item-1': true, 'item-2': true, 'item-3': true },
      },
    } as RootState;

    it('selectIsItemRead should return true for read item', () => {
      expect(selectIsItemRead(mockState, 'item-1')).toBe(true);
    });

    it('selectIsItemRead should return false for unread item', () => {
      expect(selectIsItemRead(mockState, 'item-999')).toBe(false);
    });

    it('selectReadItemIds should return array of read IDs', () => {
      const ids = selectReadItemIds(mockState);
      expect(ids).toHaveLength(3);
      expect(ids).toContain('item-1');
      expect(ids).toContain('item-2');
      expect(ids).toContain('item-3');
    });

    it('selectReadItemCount should return correct count', () => {
      expect(selectReadItemCount(mockState)).toBe(3);
    });

    it('selectReadItemCount should return 0 for empty state', () => {
      const emptyState: RootState = {
        readFeedItems: { readItemIds: {} },
      } as RootState;

      expect(selectReadItemCount(emptyState)).toBe(0);
    });
  });
});
