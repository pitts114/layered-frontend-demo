import type { Meta, StoryObj } from '@storybook/react';
import { RssFeedItemPreview } from './RssFeedItemPreview';

const meta = {
  title: 'Data Display/RssFeedItemPreview',
  component: RssFeedItemPreview,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RssFeedItemPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  args: {
    title: "Jupiter's Volcanic Moon Io",
    description:
      "During its close flyby of Jupiter's moon Io on December 30, 2023, NASA's Juno spacecraft captured some of the most detailed imagery ever of Io's volcanic surface.",
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg',
    imageAlt: 'Jupiter moon Io',
  },
};

export const WithoutImage: Story = {
  args: {
    title: 'Breaking News: Scientists Make Discovery',
    description:
      'Researchers have announced a groundbreaking discovery that could change our understanding of the universe. The findings were published in a leading scientific journal.',
  },
};

export const WithoutDescription: Story = {
  args: {
    title: 'Quick Update: Markets Rally',
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg',
    imageAlt: 'Hubble space telescope image',
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Simple Headline Without Additional Context',
  },
};

export const ImageTop: Story = {
  args: {
    title: 'Hubble Surveys Cloudy Cluster',
    description: 'This NASA/ESA Hubble Space Telescope image features the nebula LMC N44C.',
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg',
    imageAlt: 'Hubble nebula image',
    imagePosition: 'top',
  },
};

export const ImageLeft: Story = {
  args: {
    title: 'Space Exploration Update',
    description:
      'Latest developments in space exploration and research missions around the solar system.',
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg',
    imageAlt: 'Space image',
    imagePosition: 'left',
  },
};

export const LongTitle: Story = {
  args: {
    title:
      'This is an Extremely Long Title That Should Be Truncated When It Exceeds Two Lines to Maintain Consistent Card Heights',
    description: 'Regular description text that follows the long title.',
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg',
  },
};

export const LongDescription: Story = {
  args: {
    title: 'Article with Long Content',
    description:
      'This is a very long description that contains multiple sentences and detailed information about the topic. It should be truncated after three lines to keep the preview cards consistent in height. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: 'https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg',
  },
};

export const FeedList: Story = {
  render: () => (
    <div className="space-y-4 max-w-2xl">
      <RssFeedItemPreview
        title="Jupiter's Volcanic Moon Io"
        description="During its close flyby of Jupiter's moon Io on December 30, 2023, NASA's Juno spacecraft captured some of the most detailed imagery ever."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg"
        imageAlt="Jupiter moon Io"
      />
      <RssFeedItemPreview
        title="Hubble Surveys Cloudy Cluster"
        description="This NASA/ESA Hubble Space Telescope image features the nebula LMC N44C."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg"
        imageAlt="Hubble nebula"
      />
      <RssFeedItemPreview
        title="Breaking News Update"
        description="Important developments in the field of astronomy and space exploration."
      />
      <RssFeedItemPreview
        title="Research Paper Published"
        description="New findings published in a peer-reviewed journal reveal insights into planetary formation and the early solar system."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg"
      />
    </div>
  ),
};

export const GridLayout: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
      <RssFeedItemPreview
        title="Space Discovery"
        description="Amazing findings from deep space exploration."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg"
        imagePosition="top"
      />
      <RssFeedItemPreview
        title="Telescope Observations"
        description="New observations reveal unexpected patterns."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg"
        imagePosition="top"
      />
      <RssFeedItemPreview
        title="Mission Update"
        description="Latest update from ongoing space missions."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg"
        imagePosition="top"
      />
      <RssFeedItemPreview
        title="Research Results"
        description="Groundbreaking research results announced."
        image="https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg"
        imagePosition="top"
      />
    </div>
  ),
};

export const CustomClassName: Story = {
  args: {
    title: 'Custom Styled Item',
    description: 'This item has custom classes applied.',
    className: 'opacity-80 transform hover:scale-105 transition-transform',
  },
};

export const EmptyState: Story = {
  args: {},
};
