require "rails_helper"

RSpec.describe CreateRssFeedItemService do
  describe "#call" do
    let(:service) { described_class.new }
    let(:rss_feed) do
      rss_feed_url = RssFeedUrl.create!(url: "https://example.com/feed")
      RssFeed.create!(
        rss_feed_url: rss_feed_url,
        title: "Test Feed",
        description: "Test Description",
        link: "https://example.com"
      )
    end

    let(:params) do
      {
        rss_feed_id: rss_feed.id,
        title: "Test Article",
        link: "https://example.com/article",
        description: "Article description",
        content: "Full article content here",
        guid: "unique-guid-123",
        image: "https://example.com/image.jpg"
      }
    end

    it "creates a new feed item with correct attributes" do
      result = service.call(**params)

      expect(result).to be_a(RssFeedItem)
      expect(result.rss_feed_id).to eq(rss_feed.id)
      expect(result.title).to eq("Test Article")
      expect(result.link).to eq("https://example.com/article")
      expect(result.description).to eq("Article description")
      expect(result.content).to eq("Full article content here")
      expect(result.guid).to eq("unique-guid-123")
      expect(result.image).to eq("https://example.com/image.jpg")
    end

    it "does not create duplicate feed items with same attributes" do
      first_result = service.call(**params)
      second_result = service.call(**params)

      expect(first_result.id).to eq(second_result.id)
      expect(RssFeedItem.count).to eq(1)
    end
  end
end
