import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Heading,
  Input,
  Stack,
  Text,
  Spinner,
  Flex,
  RssFeedItemPreview,
} from '@obm/ui-components';
import { feedApi, type RssFeedItem, selectIsItemRead } from '@obm/domain';
import { useDebounce } from '../hooks';
import { useAppDispatch, useAppSelector } from '../store/hooks';

// Component to wrap feed item with read status
const FeedItemWithReadStatus = ({
  item,
  onClick
}: {
  item: RssFeedItem;
  onClick: (item: RssFeedItem) => void;
}) => {
  const isRead = useAppSelector(state => selectIsItemRead(state, item.id));

  return (
    <div className={isRead ? 'opacity-60' : ''}>
      <RssFeedItemPreview
        title={item.title}
        description={item.description}
        image={item.image || undefined}
        imageAlt={item.title}
        imagePosition="left"
        onClick={() => onClick(item)}
      />
    </div>
  );
};

export const RssFeedPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // State for feed data
  const [feedData, setFeedData] = useState<{ results: RssFeedItem[]; count: number } | null>(null);
  const [isFeedLoading, setIsFeedLoading] = useState(false);
  const [feedError, setFeedError] = useState<string | null>(null);

  // State for search data
  const [searchData, setSearchData] = useState<{ results: RssFeedItem[]; count: number } | null>(null);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Fetch all feed items when not searching
  useEffect(() => {
    if (!debouncedSearchQuery) {
      setIsFeedLoading(true);
      setFeedError(null);

      dispatch(feedApi.endpoints.getFeed.initiate())
        .unwrap()
        .then((data) => {
          setFeedData(data);
          setIsFeedLoading(false);
        })
        .catch((error) => {
          setFeedError(error || 'Failed to load feed');
          setIsFeedLoading(false);
        });
    }
  }, [debouncedSearchQuery, dispatch]);

  // Search feed items when searching
  useEffect(() => {
    if (debouncedSearchQuery) {
      setIsSearchLoading(true);
      setSearchError(null);

      dispatch(feedApi.endpoints.searchFeed.initiate(debouncedSearchQuery))
        .unwrap()
        .then((data) => {
          setSearchData(data);
          setIsSearchLoading(false);
        })
        .catch((error) => {
          setSearchError(error || 'Failed to search feed');
          setIsSearchLoading(false);
        });
    }
  }, [debouncedSearchQuery, dispatch]);

  const handleItemClick = (item: RssFeedItem) => {
    navigate(`/feed/${item.id}`, { state: { item } });
  };

  // Determine which data to display
  const items = debouncedSearchQuery ? searchData?.results : feedData?.results;
  const count = debouncedSearchQuery ? searchData?.count : feedData?.count;
  const isLoading = debouncedSearchQuery ? isSearchLoading : isFeedLoading;
  const error = debouncedSearchQuery ? searchError : feedError;

  return (
    <Container maxWidth="xl">
      <Box padding={8}>
        <Stack direction="vertical" spacing={6}>
          {/* Header */}
          <Box>
            <Heading level={1} className="mb-2">
              RSS Feed
            </Heading>
            <Text variant="body2" color="muted">
              Browse and search through RSS feed items
            </Text>
          </Box>

          {/* Search Input */}
          <Input
            type="text"
            placeholder="Search feed items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />

          {/* Results Count */}
          {!isLoading && count !== undefined && (
            <Text variant="body2" color="muted">
              {debouncedSearchQuery
                ? `Found ${count} result${count !== 1 ? 's' : ''} for "${debouncedSearchQuery}"`
                : `Showing ${count} feed item${count !== 1 ? 's' : ''}`}
            </Text>
          )}

          {/* Loading State */}
          {isLoading && (
            <Flex justify="center" align="center" className="py-12">
              <Spinner size="lg" />
            </Flex>
          )}

          {/* Error State */}
          {error && (
            <Box className="p-4 bg-red-100 dark:bg-red-900 rounded-lg">
              <Text color="error">
                Error loading feed items. Please try again later.
              </Text>
            </Box>
          )}

          {/* Empty State */}
          {!isLoading && !error && items?.length === 0 && (
            <Flex justify="center" align="center" className="py-12">
              <Text variant="body1" color="muted">
                {debouncedSearchQuery
                  ? 'No results found. Try a different search term.'
                  : 'No feed items available yet.'}
              </Text>
            </Flex>
          )}

          {/* Feed Items */}
          {!isLoading && !error && items && items.length > 0 && (
            <Stack direction="vertical" spacing={4}>
              {items.map((item: RssFeedItem) => (
                <FeedItemWithReadStatus
                  key={item.id}
                  item={item}
                  onClick={handleItemClick}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Box>
    </Container>
  );
};
