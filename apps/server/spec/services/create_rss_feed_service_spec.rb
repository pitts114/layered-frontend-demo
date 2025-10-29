require "rails_helper"

RSpec.describe CreateRssFeedService do
  describe "#call" do
    let(:service) { described_class.new }
    let(:rss_feed_url) { RssFeedUrl.create!(url: "https://www.nasa.gov/feeds/iotd-feed/") }

    let(:params) do
      {
        rss_feed_url_id: rss_feed_url.id,
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      }
    end

    it "creates a new feed with correct attributes" do
      result = service.call(**params)

      expect(result).to be_a(RssFeed)
      expect(result.rss_feed_url_id).to eq(rss_feed_url.id)
      expect(result.title).to eq("NASA Image of the Day")
      expect(result.description).to eq("The latest NASA Image of the Day")
      expect(result.link).to eq("https://www.nasa.gov/image-of-the-day/")
    end

    it "does not create duplicate feeds with same attributes" do
      first_result = service.call(**params)
      second_result = service.call(**params)

      expect(first_result.id).to eq(second_result.id)
      expect(RssFeed.count).to eq(1)
    end
  end
end
