import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { RssFeedItemPage } from './RssFeedItemPage';
import type { RssFeedItem } from '@obm/domain';
import { createTestStore } from '../tests/helpers';

// Mock the router hooks
const mockNavigate = vi.fn();
const mockUseLocation = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => mockUseLocation(),
  };
});

// Helper to create a mock feed item
const createMockFeedItem = (): RssFeedItem => ({
  id: '123',
  title: 'NASA Discovers Water on Mars',
  description:
    'Scientists at NASA have made an incredible discovery of water on the surface of Mars, potentially indicating past or present life.',
  content:
    'Scientists at NASA have made an incredible discovery of water on the surface of Mars, potentially indicating past or present life. This groundbreaking finding opens up new possibilities for understanding the history of Mars and the potential for life beyond Earth.',
  link: 'https://nasa.gov/mars-water',
  guid: 'guid-123',
  image: 'https://nasa.gov/image.jpg',
  created_at: '2025-10-22T12:00:00.000Z',
  rss_feed: {
    id: 'feed-1',
    title: 'NASA News',
    description: 'Latest news from NASA',
    link: 'https://nasa.gov',
  },
});

// Helper to render with router and Redux store
const renderWithRouter = (component: React.ReactElement) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe('RssFeedItemPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('With Feed Item', () => {
    beforeEach(() => {
      mockUseLocation.mockReturnValue({
        state: { item: createMockFeedItem() },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });
    });

    it('renders the feed item title', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(screen.getByText('NASA Discovers Water on Mars')).toBeInTheDocument();
    });

    it('renders the feed item description', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(
        screen.getByText(/Scientists at NASA have made an incredible discovery/)
      ).toBeInTheDocument();
    });

    it('renders content when available', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(
        screen.getByText(/This groundbreaking finding opens up new possibilities/)
      ).toBeInTheDocument();
    });

    it('falls back to description when content is not available', () => {
      const itemWithoutContent: RssFeedItem = {
        ...createMockFeedItem(),
        content: null,
      };

      mockUseLocation.mockReturnValue({
        state: { item: itemWithoutContent },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });

      renderWithRouter(<RssFeedItemPage />);

      expect(
        screen.getByText(/Scientists at NASA have made an incredible discovery/)
      ).toBeInTheDocument();
    });

    it('renders sanitized HTML content correctly', () => {
      const itemWithHtmlContent: RssFeedItem = {
        ...createMockFeedItem(),
        content: '<p>This is <strong>bold text</strong> and <em>italic text</em>.</p>',
      };

      mockUseLocation.mockReturnValue({
        state: { item: itemWithHtmlContent },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });

      const { container } = renderWithRouter(<RssFeedItemPage />);

      expect(container.querySelector('p')).toBeInTheDocument();
      expect(container.querySelector('strong')).toBeInTheDocument();
      expect(container.querySelector('em')).toBeInTheDocument();
      expect(screen.getByText('bold text')).toBeInTheDocument();
      expect(screen.getByText('italic text')).toBeInTheDocument();
    });

    it('renders complex HTML with lists and links', () => {
      const itemWithComplexHtml: RssFeedItem = {
        ...createMockFeedItem(),
        content: `
          <h2>Article Title</h2>
          <p>Introduction with <a href="https://example.com">a link</a>.</p>
          <ul>
            <li>First point</li>
            <li>Second point</li>
          </ul>
        `,
      };

      mockUseLocation.mockReturnValue({
        state: { item: itemWithComplexHtml },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });

      const { container } = renderWithRouter(<RssFeedItemPage />);

      expect(container.querySelector('h2')).toBeInTheDocument();
      expect(container.querySelector('ul')).toBeInTheDocument();
      expect(container.querySelector('li')).toBeInTheDocument();
      expect(container.querySelector('a[href="https://example.com"]')).toBeInTheDocument();
    });

    it('renders the feed source badge', () => {
      renderWithRouter(<RssFeedItemPage />);

      // Badge appears twice on the page (badge and source info), so check for role
      const badges = screen.getAllByText('NASA News');
      expect(badges.length).toBeGreaterThanOrEqual(1);
    });

    it('renders the image when provided', () => {
      renderWithRouter(<RssFeedItemPage />);

      const image = screen.getByAltText('NASA Discovers Water on Mars');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', 'https://nasa.gov/image.jpg');
    });

    it('renders the formatted date', () => {
      renderWithRouter(<RssFeedItemPage />);

      // The date should be formatted as "October 22, 2025"
      expect(screen.getByText(/Published on/)).toBeInTheDocument();
      expect(screen.getByText(/October 22, 2025/)).toBeInTheDocument();
    });

    it('renders source information section', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(screen.getByText('Source Information')).toBeInTheDocument();
      expect(screen.getByText('Feed:')).toBeInTheDocument();
      expect(screen.getByText('About:')).toBeInTheDocument();
      expect(screen.getByText('Latest news from NASA')).toBeInTheDocument();
    });

    it('renders link to original article', () => {
      renderWithRouter(<RssFeedItemPage />);

      const link = screen.getByText('View Original Article →').closest('a');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', 'https://nasa.gov/mars-water');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('has a back button that navigates to feed page', async () => {
      const user = userEvent.setup();
      renderWithRouter(<RssFeedItemPage />);

      const backButton = screen.getByText('← Back to Feed');
      expect(backButton).toBeInTheDocument();

      await user.click(backButton);

      expect(mockNavigate).toHaveBeenCalledWith('/feed');
    });

    it('renders without image when image is not provided', () => {
      const itemWithoutImage: RssFeedItem = {
        ...createMockFeedItem(),
        image: null,
      };

      mockUseLocation.mockReturnValue({
        state: { item: itemWithoutImage },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });

      renderWithRouter(<RssFeedItemPage />);

      expect(screen.queryByRole('img')).not.toBeInTheDocument();
      expect(screen.getByText('NASA Discovers Water on Mars')).toBeInTheDocument();
    });

    it('does not render About section when feed description is empty', () => {
      const itemWithoutFeedDescription: RssFeedItem = {
        ...createMockFeedItem(),
        rss_feed: {
          ...createMockFeedItem().rss_feed,
          description: '',
        },
      };

      mockUseLocation.mockReturnValue({
        state: { item: itemWithoutFeedDescription },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });

      renderWithRouter(<RssFeedItemPage />);

      expect(screen.getByText('Source Information')).toBeInTheDocument();
      expect(screen.getByText('Feed:')).toBeInTheDocument();
      // "About:" should not be rendered when description is empty
      const aboutTexts = screen.queryAllByText('About:');
      expect(aboutTexts).toHaveLength(0);
    });
  });

  describe('Without Feed Item', () => {
    beforeEach(() => {
      mockUseLocation.mockReturnValue({
        state: null,
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });
    });

    it('displays "Feed item not found" message', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(screen.getByText('Feed item not found')).toBeInTheDocument();
    });

    it('shows a back button to return to feed', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(screen.getByText('Back to Feed')).toBeInTheDocument();
    });

    it('navigates back to feed when button is clicked', async () => {
      const user = userEvent.setup();
      renderWithRouter(<RssFeedItemPage />);

      const backButton = screen.getByText('Back to Feed');
      await user.click(backButton);

      expect(mockNavigate).toHaveBeenCalledWith('/feed');
    });

    it('does not render feed item content', () => {
      renderWithRouter(<RssFeedItemPage />);

      expect(screen.queryByText('NASA Discovers Water on Mars')).not.toBeInTheDocument();
      expect(screen.queryByText('Source Information')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      mockUseLocation.mockReturnValue({
        state: { item: createMockFeedItem() },
        pathname: '/feed/123',
        search: '',
        hash: '',
        key: 'default',
      });
    });

    it('has proper image alt text', () => {
      renderWithRouter(<RssFeedItemPage />);

      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('alt', 'NASA Discovers Water on Mars');
    });

    it('external link has proper security attributes', () => {
      renderWithRouter(<RssFeedItemPage />);

      const link = screen.getByText('View Original Article →').closest('a');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('back button is keyboard accessible', () => {
      renderWithRouter(<RssFeedItemPage />);

      const backButton = screen.getByText('← Back to Feed');
      expect(backButton.tagName.toLowerCase()).toBe('button');
    });
  });
});
