require "rails_helper"

RSpec.describe CreateRssFeedService do
  describe "#call" do
    let(:rss_feed_model) { double(:rss_feed_model) }
    let(:service) { described_class.new(rss_feed_model: rss_feed_model) }

    let(:params) do
      {
        rss_feed_url_id: "url-uuid-123",
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      }
    end

    let(:rss_feed) { double(:rss_feed) }

    it "calls find_or_create_by with correct attributes" do
      expect(rss_feed_model).to receive(:find_or_create_by).with(
        rss_feed_url_id: "url-uuid-123",
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      ).and_return(rss_feed)

      result = service.call(**params)

      expect(result).to eq(rss_feed)
    end

    it "returns the found or created feed" do
      allow(rss_feed_model).to receive(:find_or_create_by).and_return(rss_feed)

      result = service.call(**params)

      expect(result).to eq(rss_feed)
    end
  end
end
