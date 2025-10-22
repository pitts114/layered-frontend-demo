import { createSelector } from '@reduxjs/toolkit';
import { feedApi } from './feedApiSlice';
import type { RootState } from '../../store';
import type { RssFeedItem } from '@obm/api-client';

// Enriched feed item with read status
export interface RssFeedItemWithReadStatus extends RssFeedItem {
  isRead: boolean;
}

// Selector that enriches feed items with read status
export const selectFeedItemsWithReadStatus = createSelector(
  [
    (state: RootState) => feedApi.endpoints.getFeed.select()(state).data?.results,
    (state: RootState) => state.readFeedItems.readItemIds,
  ],
  (feedItems, readItemIds): RssFeedItemWithReadStatus[] | undefined => {
    if (!feedItems) return undefined;

    return feedItems.map(item => ({
      ...item,
      isRead: !!readItemIds[item.id],
    }));
  }
);

// Selector that enriches search results with read status
export const selectSearchResultsWithReadStatus = createSelector(
  [
    (state: RootState, query: string) =>
      feedApi.endpoints.searchFeed.select(query)(state).data?.results,
    (state: RootState) => state.readFeedItems.readItemIds,
  ],
  (searchResults, readItemIds): RssFeedItemWithReadStatus[] | undefined => {
    if (!searchResults) return undefined;

    return searchResults.map(item => ({
      ...item,
      isRead: !!readItemIds[item.id],
    }));
  }
);
