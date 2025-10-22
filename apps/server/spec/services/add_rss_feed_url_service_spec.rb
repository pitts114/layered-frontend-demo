require "rails_helper"

RSpec.describe AddRssFeedUrlService do
  describe "#call" do
    let(:rss_feed_url_model) { double(:rss_feed_url_model) }
    let(:fetch_rss_feed_job) { double(:fetch_rss_feed_job) }
    let(:service) do
      described_class.new(
        rss_feed_url_model: rss_feed_url_model,
        fetch_rss_feed_job: fetch_rss_feed_job
      )
    end

    let(:url) { "https://www.nasa.gov/feeds/iotd-feed/" }
    let(:rss_feed_url) { double(:rss_feed_url, id: "uuid-123") }

    it "finds or creates the RSS feed URL and enqueues a fetch job" do
      expect(rss_feed_url_model).to receive(:find_or_create_by).with(url: url).and_return(rss_feed_url)
      expect(fetch_rss_feed_job).to receive(:perform_later).with(rss_feed_url_id: "uuid-123")

      result = service.call(url: url)

      expect(result).to eq(rss_feed_url)
    end

    it "returns the RSS feed URL record" do
      allow(rss_feed_url_model).to receive(:find_or_create_by).and_return(rss_feed_url)
      allow(fetch_rss_feed_job).to receive(:perform_later)

      result = service.call(url: url)

      expect(result).to eq(rss_feed_url)
    end
  end
end
