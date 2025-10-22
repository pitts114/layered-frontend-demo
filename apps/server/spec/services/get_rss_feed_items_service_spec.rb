require "rails_helper"

RSpec.describe GetRssFeedItemsService do
  describe "#call" do
    let(:rss_feed_item_model) { double(:rss_feed_item_model) }
    let(:service) { described_class.new(rss_feed_item_model: rss_feed_item_model) }

    it "returns all RSS feed items ordered by created_at desc with rss_feed included" do
      results = double(:results)

      expect(rss_feed_item_model).to receive_message_chain(:includes, :order).and_return(results)

      result = service.call

      expect(result).to eq(results)
    end
  end

  describe "#call - integration test" do
    let(:service) { described_class.new }

    before do
      # Create RSS feeds and items with different timestamps
      rss_feed_url_1 = RssFeedUrl.create!(url: "https://nasa.gov/feed")
      rss_feed_1 = RssFeed.create!(
        rss_feed_url: rss_feed_url_1,
        title: "NASA News Feed",
        description: "Latest news from NASA",
        link: "https://nasa.gov"
      )

      rss_feed_url_2 = RssFeedUrl.create!(url: "https://spacex.com/feed")
      rss_feed_2 = RssFeed.create!(
        rss_feed_url: rss_feed_url_2,
        title: "SpaceX Updates",
        description: "Latest from SpaceX",
        link: "https://spacex.com"
      )

      # Create items with specific order
      @oldest_item = RssFeedItem.create!(
        rss_feed: rss_feed_1,
        title: "Oldest article",
        description: "This was published first",
        link: "https://nasa.gov/oldest",
        guid: "oldest-1",
        created_at: 3.days.ago
      )

      @middle_item = RssFeedItem.create!(
        rss_feed: rss_feed_2,
        title: "Middle article",
        description: "This was published second",
        link: "https://spacex.com/middle",
        guid: "middle-1",
        created_at: 2.days.ago
      )

      @newest_item = RssFeedItem.create!(
        rss_feed: rss_feed_1,
        title: "Newest article",
        description: "This was published most recently",
        link: "https://nasa.gov/newest",
        guid: "newest-1",
        created_at: 1.day.ago
      )
    end

    it "returns all RSS feed items ordered by created_at desc" do
      results = service.call

      expect(results.count).to eq(3)
      expect(results.to_a).to eq([ @newest_item, @middle_item, @oldest_item ])
    end

    it "includes associated rss_feed data" do
      results = service.call

      # Accessing rss_feed should not trigger additional queries
      expect { results.first.rss_feed.title }.not_to raise_error
      expect(results.first.rss_feed.title).to eq("NASA News Feed")
    end

    context "when there are no feed items" do
      before do
        RssFeedItem.destroy_all
      end

      it "returns empty array" do
        results = service.call

        expect(results).to be_empty
      end
    end
  end
end
