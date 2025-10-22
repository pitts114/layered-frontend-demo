export { setupStore } from './store';
export type { RootState, AppStore, AppDispatch } from './store';
export type { Services } from './services';
export { increment, decrement, selectCount } from './features/counter/counterSlice';
export { default as counterReducer } from './features/counter/counterSlice';
export {
  loginUser,
  registerUser,
  logoutUser,
  checkAuth,
  clearError,
  logout,
  login,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthInitializing,
  selectAuthError,
} from './features/auth/authSlice';
export type { User, AuthState } from './features/auth/authSlice';
export { default as authReducer } from './features/auth/authSlice';

// Feed API
export { feedApi } from './features/feed/feedApiSlice';
export type { RssFeed, RssFeedItem, FeedResponse, SearchResponse } from '@obm/api-client';

// Read Feed Items
export {
  markAsRead,
  markAsUnread,
  clearAll,
  selectIsItemRead,
  selectReadItemIds,
  selectReadItemCount,
} from './features/readFeedItems/readFeedItemsSlice';
export type { ReadFeedItemsState } from './features/readFeedItems/readFeedItemsSlice';
export { default as readFeedItemsReducer } from './features/readFeedItems/readFeedItemsSlice';

// Feed Selectors
export {
  selectFeedItemsWithReadStatus,
  selectSearchResultsWithReadStatus,
} from './features/feed/feedSelectors';
export type { RssFeedItemWithReadStatus } from './features/feed/feedSelectors';
