require "rails_helper"

RSpec.describe FetchRssFeedsService do
  describe "#call" do
    let(:service) { described_class.new }

    it "enqueues a FetchRssFeedJob for each RSS feed URL" do
      rss_feed_url_1 = RssFeedUrl.create!(url: "https://feed1.com/rss")
      rss_feed_url_2 = RssFeedUrl.create!(url: "https://feed2.com/rss")
      rss_feed_url_3 = RssFeedUrl.create!(url: "https://feed3.com/rss")

      expect(FetchRssFeedJob).to receive(:perform_later).with(rss_feed_url_id: rss_feed_url_1.id)
      expect(FetchRssFeedJob).to receive(:perform_later).with(rss_feed_url_id: rss_feed_url_2.id)
      expect(FetchRssFeedJob).to receive(:perform_later).with(rss_feed_url_id: rss_feed_url_3.id)

      service.call
    end

    context "when there are no RSS feed URLs" do
      it "does not enqueue any jobs" do
        expect(FetchRssFeedJob).not_to receive(:perform_later)

        service.call
      end
    end
  end
end
