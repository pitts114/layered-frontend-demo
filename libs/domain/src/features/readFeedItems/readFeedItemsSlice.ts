import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

export interface ReadFeedItemsState {
  readItemIds: { [id: string]: true };
}

const initialState: ReadFeedItemsState = {
  readItemIds: {},
};

export const readFeedItemsSlice = createSlice({
  name: 'readFeedItems',
  initialState,
  reducers: {
    markAsRead: (state, action: PayloadAction<string>) => {
      state.readItemIds[action.payload] = true;
    },
    markAsUnread: (state, action: PayloadAction<string>) => {
      delete state.readItemIds[action.payload];
    },
    clearAll: (state) => {
      state.readItemIds = {};
    },
  },
});

// Selectors
export const selectIsItemRead = (state: RootState, itemId: string): boolean => {
  return !!state.readFeedItems.readItemIds[itemId];
};

export const selectReadItemIds = (state: RootState): string[] => {
  return Object.keys(state.readFeedItems.readItemIds);
};

export const selectReadItemCount = (state: RootState): number => {
  return Object.keys(state.readFeedItems.readItemIds).length;
};

export const { markAsRead, markAsUnread, clearAll } = readFeedItemsSlice.actions;

export default readFeedItemsSlice.reducer;
