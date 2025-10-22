import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  Flex,
  Badge,
} from '@obm/ui-components';
import type { RssFeedItem } from '@obm/domain';
import { markAsRead } from '@obm/domain';
import { useAppDispatch } from '../store/hooks';

export const RssFeedItemPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const item = location.state?.item as RssFeedItem | undefined;

  // Mark item as read when component mounts
  useEffect(() => {
    if (item?.id) {
      dispatch(markAsRead(item.id));
    }
  }, [item?.id, dispatch]);

  if (!item) {
    return (
      <Container maxWidth="md">
        <Box padding={8}>
          <Stack direction="vertical" spacing={4} align="center">
            <Text variant="body1" color="muted">
              Feed item not found
            </Text>
            <Button onClick={() => navigate('/feed')}>Back to Feed</Button>
          </Stack>
        </Box>
      </Container>
    );
  }

  const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Container maxWidth="lg">
      <Box padding={8}>
        <Stack direction="vertical" spacing={6}>
          {/* Back Button */}
          <Box>
            <Button
              onClick={() => navigate('/feed')}
              variant="secondary"
              size="small"
            >
              ← Back to Feed
            </Button>
          </Box>

          {/* Feed Source Badge */}
          <Box>
            <Badge variant="info">{item.rss_feed.title}</Badge>
          </Box>

          {/* Title */}
          <Heading level={1}>{item.title}</Heading>

          {/* Date */}
          <Text variant="body2" color="muted">
            Published on {formattedDate}
          </Text>

          {/* Image */}
          {item.image && (
            <Box className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto max-h-96 object-cover"
              />
            </Box>
          )}

          {/* Content */}
          <Box className="prose dark:prose-invert max-w-none">
            <div
              className="text-base text-gray-900 dark:text-gray-100"
              dangerouslySetInnerHTML={{ __html: item.content || item.description || '' }}
            />
          </Box>

          {/* Feed Information */}
          <Box className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <Stack direction="vertical" spacing={2}>
              <Text variant="body2" weight="semibold">
                Source Information
              </Text>
              <Stack direction="vertical" spacing={1}>
                <Flex gap={2}>
                  <Text variant="body2" color="muted">
                    Feed:
                  </Text>
                  <Text variant="body2">{item.rss_feed.title}</Text>
                </Flex>
                {item.rss_feed.description && (
                  <Flex gap={2}>
                    <Text variant="body2" color="muted">
                      About:
                    </Text>
                    <Text variant="body2">{item.rss_feed.description}</Text>
                  </Flex>
                )}
              </Stack>
            </Stack>
          </Box>

          {/* Original Link */}
          {item.link && (
            <Box>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="primary">View Original Article →</Button>
              </a>
            </Box>
          )}
        </Stack>
      </Box>
    </Container>
  );
};
