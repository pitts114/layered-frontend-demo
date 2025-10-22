require "rails_helper"

RSpec.describe CreateRssFeedItemService do
  describe "#call" do
    let(:rss_feed_item_model) { double(:rss_feed_item_model) }
    let(:service) { described_class.new(rss_feed_item_model: rss_feed_item_model) }

    let(:params) do
      {
        title: "Test Article",
        link: "https://example.com/article",
        description: "Article description",
        content: "Full article content here",
        guid: "unique-guid-123",
        image: "https://example.com/image.jpg",
        rss_feed_id: "feed-uuid-123"
      }
    end

    let(:rss_feed_item) { double(:rss_feed_item) }

    it "calls find_or_create_by with correct attributes" do
      expect(rss_feed_item_model).to receive(:find_or_create_by).with(
        rss_feed_id: "feed-uuid-123",
        title: "Test Article",
        link: "https://example.com/article",
        description: "Article description",
        content: "Full article content here",
        guid: "unique-guid-123",
        image: "https://example.com/image.jpg"
      ).and_return(rss_feed_item)

      result = service.call(**params)

      expect(result).to eq(rss_feed_item)
    end

    it "returns the found or created feed item" do
      allow(rss_feed_item_model).to receive(:find_or_create_by).and_return(rss_feed_item)

      result = service.call(**params)

      expect(result).to eq(rss_feed_item)
    end
  end
end
