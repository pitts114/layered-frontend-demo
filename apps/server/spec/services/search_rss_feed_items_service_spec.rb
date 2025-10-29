require "rails_helper"

RSpec.describe SearchRssFeedItemsService do
  describe "#call - integration test" do
    let(:service) { described_class.new }

    before do
      # Create first RSS feed about NASA
      rss_feed_url_1 = RssFeedUrl.create!(url: "https://nasa.gov/feed")
      rss_feed_1 = RssFeed.create!(
        rss_feed_url: rss_feed_url_1,
        title: "NASA News Feed",
        description: "Latest news from NASA",
        link: "https://nasa.gov"
      )

      RssFeedItem.create!(
        rss_feed: rss_feed_1,
        title: "NASA discovers water on Mars",
        description: "Scientists at NASA have made an incredible discovery",
        link: "https://nasa.gov/mars-water",
        guid: "nasa-mars-1"
      )

      RssFeedItem.create!(
        rss_feed: rss_feed_1,
        title: "New telescope launched",
        description: "A powerful new space telescope",
        link: "https://nasa.gov/telescope",
        guid: "nasa-telescope-1"
      )

      # Create second RSS feed about SpaceX
      rss_feed_url_2 = RssFeedUrl.create!(url: "https://spacex.com/feed")
      rss_feed_2 = RssFeed.create!(
        rss_feed_url: rss_feed_url_2,
        title: "SpaceX Updates",
        description: "Latest from SpaceX",
        link: "https://spacex.com"
      )

      RssFeedItem.create!(
        rss_feed: rss_feed_2,
        title: "Starship test flight successful",
        description: "SpaceX achieves milestone with Starship",
        link: "https://spacex.com/starship",
        guid: "spacex-starship-1"
      )

      RssFeedItem.create!(
        rss_feed: rss_feed_2,
        title: "NASA partnership announced",
        description: "SpaceX teams up with NASA for moon mission",
        link: "https://spacex.com/nasa-partnership",
        guid: "spacex-nasa-1"
      )

      # Create third RSS feed unrelated
      rss_feed_url_3 = RssFeedUrl.create!(url: "https://example.com/feed")
      rss_feed_3 = RssFeed.create!(
        rss_feed_url: rss_feed_url_3,
        title: "Tech News",
        description: "General technology updates",
        link: "https://example.com"
      )

      RssFeedItem.create!(
        rss_feed: rss_feed_3,
        title: "New smartphone released",
        description: "Latest mobile device hits the market",
        link: "https://example.com/phone",
        guid: "tech-phone-1"
      )
    end

    context "searching by feed title" do
      it "returns all items from feeds whose title matches the query" do
        results = service.call(query: "SpaceX")

        # Returns 2 items from SpaceX feed (feed title match only)
        expect(results.count).to eq(2)
        expect(results.map(&:title)).to contain_exactly(
          "Starship test flight successful",
          "NASA partnership announced"
        )
      end

      it "is case insensitive" do
        results = service.call(query: "spacex")

        expect(results.count).to eq(2)
      end
    end

    context "searching by item title" do
      it "returns items with matching titles" do
        results = service.call(query: "Starship")

        expect(results.count).to eq(1)
        expect(results.first.title).to eq("Starship test flight successful")
      end
    end

    context "searching by item description" do
      it "returns items with matching descriptions" do
        results = service.call(query: "milestone")

        expect(results.count).to eq(1)
        expect(results.first.title).to eq("Starship test flight successful")
      end
    end

    context "searching across multiple fields" do
      it "returns items matching in any field (feed title, item title, or description)" do
        results = service.call(query: "NASA")

        # Should find:
        # - 2 items from NASA News Feed (matches feed title)
        # - 1 item from SpaceX feed (matches item description "NASA partnership")
        expect(results.count).to eq(3)
        expect(results.map(&:title)).to contain_exactly(
          "NASA discovers water on Mars",
          "New telescope launched",
          "NASA partnership announced"
        )
      end
    end

    context "when no results match" do
      it "returns empty array" do
        results = service.call(query: "nonexistent")

        expect(results).to be_empty
      end
    end

    context "when query is blank" do
      it "returns empty array" do
        results = service.call(query: "")

        expect(results).to be_empty
      end
    end

    context "ordering" do
      it "returns results ordered by created_at desc" do
        results = service.call(query: "NASA")

        # Results should be ordered by created_at descending
        # The most recently created item should be first
        expect(results.first.created_at).to be >= results.last.created_at
      end
    end

    context "SQL injection protection" do
      it "safely handles special SQL characters" do
        results = service.call(query: "%_'\"")

        # Should not cause SQL error and return no results
        expect(results).to be_empty
      end
    end
  end
end
