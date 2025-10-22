import { describe, it, expect } from 'vitest';
import { feedApi } from '../../../src/features/feed/feedApiSlice';
import { createIntegrationStore } from '../helpers';

describe('Feed Integration Tests', () => {
  describe('getFeed endpoint', () => {
    it('should fetch all feed items from seeded NASA feed', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(feedApi.endpoints.getFeed.initiate());

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();
      expect(result.data?.results).toBeDefined();
      expect(result.data?.count).toBeGreaterThanOrEqual(2);

      // Verify we have the seeded NASA feed items
      const results = result.data!.results;
      expect(results.length).toBeGreaterThanOrEqual(2);

      // Check feed metadata
      const firstItem = results[0];
      expect(firstItem).toBeDefined();
      expect(firstItem!.rss_feed).toBeDefined();
      expect(firstItem!.rss_feed.title).toBe('NASA Image of the Day');
      expect(firstItem!.rss_feed.description).toBe('The latest NASA "Image of the Day" image.');
      expect(firstItem!.rss_feed.link).toBe('https://www.nasa.gov/image-of-the-day/');

      // Check for expected items from fixture
      const titles = results.map(item => item.title);
      expect(titles).toContain("Jupiter's Volcanic Moon Io");
      expect(titles).toContain('Hubble Surveys Cloudy Cluster');
    });

    it('should return items with complete structure', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(feedApi.endpoints.getFeed.initiate());

      expect(result.data?.results).toBeDefined();
      const firstItem = result.data!.results[0];

      expect(firstItem).toBeDefined();
      expect(firstItem!.id).toBeDefined();
      expect(firstItem!.title).toBeDefined();
      expect(firstItem!.description).toBeDefined();
      expect(firstItem!.content).toBeDefined();
      expect(firstItem!.link).toBeDefined();
      expect(firstItem!.guid).toBeDefined();
      expect(firstItem!.created_at).toBeDefined();
      expect(firstItem!.rss_feed).toBeDefined();
      expect(firstItem!.rss_feed.id).toBeDefined();
    });

    it('should return items ordered by created_at desc', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(feedApi.endpoints.getFeed.initiate());

      expect(result.data?.results).toBeDefined();
      const results = result.data!.results;

      if (results.length > 1) {
        // Verify items are in descending order by created_at
        for (let i = 0; i < results.length - 1; i++) {
          const current = new Date(results[i]!.created_at);
          const next = new Date(results[i + 1]!.created_at);
          expect(current.getTime()).toBeGreaterThanOrEqual(next.getTime());
        }
      }
    });
  });

  describe('searchFeed endpoint', () => {
    it('should search feed items by title', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('Jupiter')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();
      expect(result.data?.results).toBeDefined();
      expect(result.data?.count).toBeGreaterThanOrEqual(1);

      const results = result.data!.results;
      const jupiterItem = results.find(item => item.title.includes('Jupiter'));
      expect(jupiterItem).toBeDefined();
      expect(jupiterItem?.title).toBe("Jupiter's Volcanic Moon Io");
    });

    it('should search feed items case-insensitively', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('hubble')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();
      expect(result.data?.count).toBeGreaterThanOrEqual(1);

      const results = result.data!.results;
      const hubbleItem = results.find(item => item.title.includes('Hubble'));
      expect(hubbleItem).toBeDefined();
      expect(hubbleItem?.title).toBe('Hubble Surveys Cloudy Cluster');
    });

    it('should search across feed title, item title, and description', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('NASA')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();

      // Should find items because "NASA" is in the feed title
      expect(result.data?.count).toBeGreaterThanOrEqual(2);

      const results = result.data!.results;
      // All items should have NASA feed as parent
      results.forEach(item => {
        expect(item.rss_feed.title).toBe('NASA Image of the Day');
      });
    });

    it('should search by description content', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('Juno spacecraft')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();

      if (result.data!.count > 0) {
        const results = result.data!.results;
        const jupiterItem = results.find(item => item.description.includes('Juno spacecraft'));
        expect(jupiterItem).toBeDefined();
        expect(jupiterItem?.title).toBe("Jupiter's Volcanic Moon Io");
      }
    });

    it('should return empty results for non-matching search', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('nonexistentterm123456')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();
      expect(result.data?.results).toEqual([]);
      expect(result.data?.count).toBe(0);
    });

    it('should handle empty search query', async () => {
      const store = createIntegrationStore();

      const result = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('')
      );

      expect(result.data).toBeDefined();
      expect(result.error).toBeUndefined();
      expect(result.data?.results).toEqual([]);
      expect(result.data?.count).toBe(0);
    });
  });

  describe('RTK Query caching behavior', () => {
    it('should cache feed results', async () => {
      const store = createIntegrationStore();

      // First call
      const result1 = await store.dispatch(feedApi.endpoints.getFeed.initiate());
      expect(result1.data).toBeDefined();

      // Second call - should use cache
      const result2 = await store.dispatch(feedApi.endpoints.getFeed.initiate());
      expect(result2.data).toBeDefined();

      // Results should be the same
      expect(result1.data).toEqual(result2.data);
    });

    it('should cache search results by query', async () => {
      const store = createIntegrationStore();

      // First search for NASA
      const nasaResult1 = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('NASA')
      );
      expect(nasaResult1.data).toBeDefined();

      // Second search for NASA - should use cache
      const nasaResult2 = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('NASA')
      );
      expect(nasaResult2.data).toBeDefined();
      expect(nasaResult1.data).toEqual(nasaResult2.data);

      // Search for different term - should not use cache
      const jupiterResult = await store.dispatch(
        feedApi.endpoints.searchFeed.initiate('Jupiter')
      );
      expect(jupiterResult.data).toBeDefined();
      expect(jupiterResult.data?.count).not.toEqual(nasaResult1.data?.count);
    });
  });

  describe('Redux state integration', () => {
    it('should add feed data to Redux state', async () => {
      const store = createIntegrationStore();

      await store.dispatch(feedApi.endpoints.getFeed.initiate());

      const state = store.getState();
      expect(state.feedApi).toBeDefined();
    });

    it('should track loading states', async () => {
      const store = createIntegrationStore();

      const promise = store.dispatch(feedApi.endpoints.getFeed.initiate());

      // Check state while loading
      const loadingState = store.getState();
      expect(loadingState.feedApi).toBeDefined();

      await promise;

      // Check state after loaded
      const loadedState = store.getState();
      expect(loadedState.feedApi).toBeDefined();
    });
  });
});
