import { describe, it, expect, beforeEach, vi } from 'vitest';
import { feedApi } from '../../../src/features/feed/feedApiSlice';
import { setupStore, type AppStore } from '../../../src/store';
import { ApiClient } from '@obm/api-client';
import type { Services } from '../../../src/services';
import { mock } from 'vitest-mock-extended';

const mockApiClient = mock<ApiClient>();

const mockServices: Services = {
  apiClient: mockApiClient,
};

describe('feedApiSlice', () => {
  let store: AppStore;

  beforeEach(() => {
    store = setupStore(mockServices);
    vi.clearAllMocks();
  });

  describe('getFeed endpoint', () => {
    it('should fetch all feed items successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            {
              id: 'item-1',
              title: 'Test Article',
              description: 'Test description',
              link: 'https://example.com/article',
              guid: 'guid-1',
              image: 'https://example.com/image.jpg',
              created_at: '2025-10-22T00:00:00.000Z',
              rss_feed: {
                id: 'feed-1',
                title: 'Test Feed',
                description: 'Test feed description',
                link: 'https://example.com',
              },
            },
          ],
          count: 1,
        },
      };

      mockApiClient.getFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.getFeed.initiate()
      );

      expect(mockApiClient.getFeed).toHaveBeenCalledTimes(1);
      expect(result.data).toEqual(mockResponse.data);
      expect(result.error).toBeUndefined();
    });

    it('should handle error when fetching feed fails', async () => {
      const mockResponse = {
        error: 'Failed to fetch feed',
      };

      mockApiClient.getFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.getFeed.initiate()
      );

      expect(mockApiClient.getFeed).toHaveBeenCalledTimes(1);
      expect(result.data).toBeUndefined();
      expect(result.error).toBe('Failed to fetch feed');
    });

    it('should handle network errors', async () => {
      mockApiClient.getFeed.mockRejectedValue(new Error('Network error'));

      const result = await store.dispatch(
        feedApi.endpoints.getFeed.initiate()
      );

      expect(mockApiClient.getFeed).toHaveBeenCalledTimes(1);
      expect(result.data).toBeUndefined();
      expect(result.error).toBe('Network error');
    });
  });

  describe('searchFeed endpoint', () => {
    it('should search feed items successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            {
              id: 'item-1',
              title: 'NASA Article',
              description: 'Article about NASA',
              link: 'https://nasa.gov/article',
              guid: 'guid-1',
              image: 'https://nasa.gov/image.jpg',
              created_at: '2025-10-22T00:00:00.000Z',
              rss_feed: {
                id: 'feed-1',
                title: 'NASA News',
                description: 'NASA news feed',
                link: 'https://nasa.gov',
              },
            },
          ],
          count: 1,
        },
      };

      mockApiClient.searchFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('NASA')
      );

      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(1);
      expect(mockApiClient.searchFeed).toHaveBeenCalledWith('NASA');
      expect(result.data).toEqual(mockResponse.data);
      expect(result.error).toBeUndefined();
    });

    it('should return empty results for non-matching search', async () => {
      const mockResponse = {
        data: {
          results: [],
          count: 0,
        },
      };

      mockApiClient.searchFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('nonexistent')
      );

      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(1);
      expect(mockApiClient.searchFeed).toHaveBeenCalledWith('nonexistent');
      expect(result.data).toEqual(mockResponse.data);
      expect(result.data?.count).toBe(0);
    });

    it('should handle error when search fails', async () => {
      const mockResponse = {
        error: 'Search failed',
      };

      mockApiClient.searchFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('test')
      );

      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(1);
      expect(result.data).toBeUndefined();
      expect(result.error).toBe('Search failed');
    });

    it('should handle network errors during search', async () => {
      mockApiClient.searchFeed.mockRejectedValue(new Error('Connection timeout'));

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('test')
      );

      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(1);
      expect(result.data).toBeUndefined();
      expect(result.error).toBe('Connection timeout');
    });

    it('should search with empty string', async () => {
      const mockResponse = {
        data: {
          results: [],
          count: 0,
        },
      };

      mockApiClient.searchFeed.mockResolvedValue(mockResponse);

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('')
      );

      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(1);
      expect(mockApiClient.searchFeed).toHaveBeenCalledWith('');
      expect(result.data).toEqual(mockResponse.data);
    });
  });

  describe('API configuration', () => {
    it('should have correct reducer path', () => {
      expect(feedApi.reducerPath).toBe('feedApi');
    });

    it('should have getFeed endpoint defined', () => {
      expect(feedApi.endpoints.getFeed).toBeDefined();
    });

    it('should have searchFeed endpoint defined', () => {
      expect(feedApi.endpoints.searchFeed).toBeDefined();
    });
  });

  describe('Redux state integration', () => {
    it('should add feed data to Redux state on successful fetch', async () => {
      const mockResponse = {
        data: {
          results: [
            {
              id: 'item-1',
              title: 'Test Article',
              description: 'Test description',
              link: 'https://example.com/article',
              guid: 'guid-1',
              image: null,
              created_at: '2025-10-22T00:00:00.000Z',
              rss_feed: {
                id: 'feed-1',
                title: 'Test Feed',
                description: 'Test feed description',
                link: 'https://example.com',
              },
            },
          ],
          count: 1,
        },
      };

      mockApiClient.getFeed.mockResolvedValue(mockResponse);

      await store.dispatch(feedApi.endpoints.getFeed.initiate());

      const state = store.getState();
      expect(state.feedApi).toBeDefined();
    });

    it('should cache results by query for search', async () => {
      const mockResponse1 = {
        data: {
          results: [
            {
              id: 'item-1',
              title: 'NASA Article',
              description: 'About NASA',
              link: 'https://nasa.gov/1',
              guid: 'guid-1',
              image: null,
              created_at: '2025-10-22T00:00:00.000Z',
              rss_feed: {
                id: 'feed-1',
                title: 'NASA News',
                description: 'NASA feed',
                link: 'https://nasa.gov',
              },
            },
          ],
          count: 1,
        },
      };

      const mockResponse2 = {
        data: {
          results: [
            {
              id: 'item-2',
              title: 'SpaceX Article',
              description: 'About SpaceX',
              link: 'https://spacex.com/1',
              guid: 'guid-2',
              image: null,
              created_at: '2025-10-22T00:00:00.000Z',
              rss_feed: {
                id: 'feed-2',
                title: 'SpaceX News',
                description: 'SpaceX feed',
                link: 'https://spacex.com',
              },
            },
          ],
          count: 1,
        },
      };

      mockApiClient.searchFeed.mockResolvedValueOnce(mockResponse1);
      mockApiClient.searchFeed.mockResolvedValueOnce(mockResponse2);

      // First search for NASA
      const result1 = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('NASA')
      );

      // Second search for SpaceX
      const result2 = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('SpaceX')
      );

      expect(result1.data?.results).toBeDefined();
      expect(result1.data?.results[0]?.title).toBe('NASA Article');
      expect(result2.data?.results).toBeDefined();
      expect(result2.data?.results[0]?.title).toBe('SpaceX Article');
      expect(mockApiClient.searchFeed).toHaveBeenCalledTimes(2);
    });
  });
});
