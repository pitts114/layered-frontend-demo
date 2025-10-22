import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RssFeedItemPreview } from './RssFeedItemPreview';

describe('RssFeedItemPreview', () => {
  it('renders title when provided', () => {
    render(<RssFeedItemPreview title="Test Article Title" />);
    expect(screen.getByText('Test Article Title')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(<RssFeedItemPreview description="Test description content" />);
    expect(screen.getByText('Test description content')).toBeInTheDocument();
  });

  it('renders image when provided', () => {
    render(<RssFeedItemPreview image="https://example.com/image.jpg" imageAlt="Test image" />);
    const img = screen.getByAltText('Test image');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/image.jpg');
  });

  it('uses default alt text when imageAlt not provided', () => {
    render(<RssFeedItemPreview image="https://example.com/image.jpg" />);
    expect(screen.getByAltText('Feed item image')).toBeInTheDocument();
  });

  it('renders all content when provided', () => {
    render(
      <RssFeedItemPreview
        title="Complete Article"
        description="Full description here"
        image="https://example.com/image.jpg"
      />
    );
    expect(screen.getByText('Complete Article')).toBeInTheDocument();
    expect(screen.getByText('Full description here')).toBeInTheDocument();
    expect(screen.getByAltText('Feed item image')).toBeInTheDocument();
  });

  it('returns null when no content provided', () => {
    const { container } = render(<RssFeedItemPreview />);
    expect(container.firstChild).toBeNull();
  });

  it('renders with image on left by default', () => {
    const { container } = render(
      <RssFeedItemPreview title="Test" image="https://example.com/image.jpg" />
    );
    expect(container.firstChild).toHaveClass('flex-row');
  });

  it('renders with image on top when specified', () => {
    const { container } = render(
      <RssFeedItemPreview title="Test" image="https://example.com/image.jpg" imagePosition="top" />
    );
    expect(container.firstChild).toHaveClass('flex-col');
  });

  it('accepts custom className', () => {
    const { container } = render(<RssFeedItemPreview title="Test" className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('forwards HTML attributes', () => {
    render(<RssFeedItemPreview title="Test" data-testid="feed-item" />);
    expect(screen.getByTestId('feed-item')).toBeInTheDocument();
  });

  it('renders with only title', () => {
    render(<RssFeedItemPreview title="Only Title" />);
    expect(screen.getByText('Only Title')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders with only description', () => {
    render(<RssFeedItemPreview description="Only description" />);
    expect(screen.getByText('Only description')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders with only image', () => {
    render(<RssFeedItemPreview image="https://example.com/image.jpg" />);
    expect(screen.getByAltText('Feed item image')).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('applies hover and shadow styles', () => {
    const { container } = render(<RssFeedItemPreview title="Test" />);
    expect(container.firstChild).toHaveClass('shadow-md', 'hover:shadow-lg');
  });

  it('applies cursor-pointer style', () => {
    const { container } = render(<RssFeedItemPreview title="Test" />);
    expect(container.firstChild).toHaveClass('cursor-pointer');
  });

  it('applies dark mode classes', () => {
    const { container } = render(<RssFeedItemPreview title="Test" />);
    expect(container.firstChild).toHaveClass('dark:bg-gray-900', 'dark:border-gray-700');
  });

  it('calls onClick when component is clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<RssFeedItemPreview title="Test" onClick={handleClick} />);

    const component = screen.getByText('Test').closest('div');
    await user.click(component!);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick when clicking on image', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RssFeedItemPreview
        title="Test"
        image="https://example.com/image.jpg"
        onClick={handleClick}
      />
    );

    const image = screen.getByAltText('Feed item image');
    await user.click(image);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick when clicking on description', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RssFeedItemPreview
        title="Test"
        description="Click me"
        onClick={handleClick}
      />
    );

    const description = screen.getByText('Click me');
    await user.click(description);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not error when clicked without onClick handler', async () => {
    const user = userEvent.setup();
    render(<RssFeedItemPreview title="Test" />);

    const component = screen.getByText('Test').closest('div');
    await expect(user.click(component!)).resolves.not.toThrow();
  });

  it('applies opacity when read is true', () => {
    const { container } = render(<RssFeedItemPreview title="Test" read={true} />);
    expect(container.firstChild).toHaveClass('opacity-60');
  });

  it('does not apply opacity when read is false', () => {
    const { container } = render(<RssFeedItemPreview title="Test" read={false} />);
    expect(container.firstChild).not.toHaveClass('opacity-60');
  });

  it('does not apply opacity by default', () => {
    const { container } = render(<RssFeedItemPreview title="Test" />);
    expect(container.firstChild).not.toHaveClass('opacity-60');
  });
});
