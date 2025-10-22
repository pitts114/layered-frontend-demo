import { describe, it, expect } from 'vitest';
import { selectFeedItemsWithReadStatus } from '../../../src/features/feed/feedSelectors';
import type { RootState } from '../../../src/store';
import type { RssFeedItem } from '@obm/api-client';

describe('feedSelectors', () => {
  const mockFeedItems: RssFeedItem[] = [
    {
      id: 'item-1',
      title: 'Article 1',
      description: 'Description 1',
      content: 'Content 1',
      link: 'https://example.com/1',
      guid: 'guid-1',
      image: null,
      created_at: '2025-01-01T00:00:00.000Z',
      rss_feed: {
        id: 'feed-1',
        title: 'Test Feed',
        description: 'Test Description',
        link: 'https://example.com',
      },
    },
    {
      id: 'item-2',
      title: 'Article 2',
      description: 'Description 2',
      content: 'Content 2',
      link: 'https://example.com/2',
      guid: 'guid-2',
      image: null,
      created_at: '2025-01-02T00:00:00.000Z',
      rss_feed: {
        id: 'feed-1',
        title: 'Test Feed',
        description: 'Test Description',
        link: 'https://example.com',
      },
    },
    {
      id: 'item-3',
      title: 'Article 3',
      description: 'Description 3',
      content: 'Content 3',
      link: 'https://example.com/3',
      guid: 'guid-3',
      image: null,
      created_at: '2025-01-03T00:00:00.000Z',
      rss_feed: {
        id: 'feed-1',
        title: 'Test Feed',
        description: 'Test Description',
        link: 'https://example.com',
      },
    },
  ];

  describe('selectFeedItemsWithReadStatus', () => {
    it('should enrich feed items with read status', () => {
      const mockState: Partial<RootState> = {
        readFeedItems: {
          readItemIds: { 'item-1': true, 'item-3': true },
        },
        feedApi: {
          queries: {
            'getFeed(undefined)': {
              status: 'fulfilled',
              data: {
                results: mockFeedItems,
                count: 3,
              },
            },
          },
        } as any,
      };

      const result = selectFeedItemsWithReadStatus(mockState as RootState);

      expect(result).toBeDefined();
      expect(result).toHaveLength(3);

      // Item 1 should be marked as read
      expect(result![0].id).toBe('item-1');
      expect(result![0].isRead).toBe(true);

      // Item 2 should be marked as unread
      expect(result![1].id).toBe('item-2');
      expect(result![1].isRead).toBe(false);

      // Item 3 should be marked as read
      expect(result![2].id).toBe('item-3');
      expect(result![2].isRead).toBe(true);
    });

    it('should return undefined when feed data is not loaded', () => {
      const mockState: Partial<RootState> = {
        readFeedItems: {
          readItemIds: {},
        },
        feedApi: {
          queries: {},
        } as any,
      };

      const result = selectFeedItemsWithReadStatus(mockState as RootState);

      expect(result).toBeUndefined();
    });

    it('should mark all items as unread when no items are read', () => {
      const mockState: Partial<RootState> = {
        readFeedItems: {
          readItemIds: {},
        },
        feedApi: {
          queries: {
            'getFeed(undefined)': {
              status: 'fulfilled',
              data: {
                results: mockFeedItems,
                count: 3,
              },
            },
          },
        } as any,
      };

      const result = selectFeedItemsWithReadStatus(mockState as RootState);

      expect(result).toBeDefined();
      expect(result).toHaveLength(3);
      result!.forEach(item => {
        expect(item.isRead).toBe(false);
      });
    });

    it('should preserve original feed item properties', () => {
      const mockState: Partial<RootState> = {
        readFeedItems: {
          readItemIds: { 'item-1': true },
        },
        feedApi: {
          queries: {
            'getFeed(undefined)': {
              status: 'fulfilled',
              data: {
                results: mockFeedItems,
                count: 3,
              },
            },
          },
        } as any,
      };

      const result = selectFeedItemsWithReadStatus(mockState as RootState);

      expect(result).toBeDefined();
      const firstItem = result![0];

      // Check that all original properties are preserved
      expect(firstItem.id).toBe('item-1');
      expect(firstItem.title).toBe('Article 1');
      expect(firstItem.description).toBe('Description 1');
      expect(firstItem.content).toBe('Content 1');
      expect(firstItem.link).toBe('https://example.com/1');
      expect(firstItem.guid).toBe('guid-1');
      expect(firstItem.image).toBe(null);
      expect(firstItem.created_at).toBe('2025-01-01T00:00:00.000Z');
      expect(firstItem.rss_feed).toBeDefined();
      expect(firstItem.rss_feed.title).toBe('Test Feed');
    });
  });
});
