import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { RssFeedPage } from './RssFeedPage';
import { createTestStore } from '../tests/helpers';

// Mock the navigate function
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Helper to render with providers
const renderWithProviders = (component: React.ReactElement) => {
  const store = createTestStore();
  return {
    ...render(
      <Provider store={store}>
        <BrowserRouter>{component}</BrowserRouter>
      </Provider>
    ),
    store,
  };
};

describe('RssFeedPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Initial Render', () => {
    it('renders the page header', () => {
      renderWithProviders(<RssFeedPage />);

      expect(screen.getByText('RSS Feed')).toBeInTheDocument();
      expect(screen.getByText('Browse and search through RSS feed items')).toBeInTheDocument();
    });

    it('renders search input', () => {
      renderWithProviders(<RssFeedPage />);

      const searchInput = screen.getByPlaceholderText('Search feed items...');
      expect(searchInput).toBeInTheDocument();
    });

    it('search input can be typed in', async () => {
      const user = userEvent.setup();
      renderWithProviders(<RssFeedPage />);

      const searchInput = screen.getByPlaceholderText('Search feed items...');
      await user.type(searchInput, 'NASA');

      expect(searchInput).toHaveValue('NASA');
    });
  });

  describe('User Interactions', () => {
    it('updates search input value when user types', async () => {
      const user = userEvent.setup();
      renderWithProviders(<RssFeedPage />);

      const searchInput = screen.getByPlaceholderText('Search feed items...') as HTMLInputElement;
      expect(searchInput.value).toBe('');

      await user.type(searchInput, 'test');
      expect(searchInput.value).toBe('test');
    });

    it('clears search input when cleared', async () => {
      const user = userEvent.setup();
      renderWithProviders(<RssFeedPage />);

      const searchInput = screen.getByPlaceholderText('Search feed items...') as HTMLInputElement;
      await user.type(searchInput, 'test');
      expect(searchInput.value).toBe('test');

      await user.clear(searchInput);
      expect(searchInput.value).toBe('');
    });
  });

  describe('Accessibility', () => {
    it('has accessible search input', () => {
      renderWithProviders(<RssFeedPage />);

      const searchInput = screen.getByPlaceholderText('Search feed items...');
      expect(searchInput).toHaveAttribute('type', 'text');
    });

    it('has proper page structure with heading', () => {
      renderWithProviders(<RssFeedPage />);

      const heading = screen.getByText('RSS Feed');
      expect(heading.tagName.toLowerCase()).toBe('h1');
    });
  });
});
