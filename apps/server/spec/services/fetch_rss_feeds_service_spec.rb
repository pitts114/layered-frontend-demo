require "rails_helper"

RSpec.describe FetchRssFeedsService do
  describe "#call" do
    let(:rss_feed_url_model) { double(:rss_feed_url_model) }
    let(:fetch_rss_feed_job) { double(:fetch_rss_feed_job) }
    let(:service) do
      described_class.new(
        rss_feed_url_model: rss_feed_url_model,
        fetch_rss_feed_job: fetch_rss_feed_job
      )
    end

    let(:rss_feed_url_1) { double(:rss_feed_url, id: "uuid-1") }
    let(:rss_feed_url_2) { double(:rss_feed_url, id: "uuid-2") }
    let(:rss_feed_url_3) { double(:rss_feed_url, id: "uuid-3") }
    let(:rss_feed_urls) { [ rss_feed_url_1, rss_feed_url_2, rss_feed_url_3 ] }

    it "enqueues a FetchRssFeedJob for each RSS feed URL" do
      expect(rss_feed_url_model).to receive(:all).and_return(rss_feed_urls)

      expect(fetch_rss_feed_job).to receive(:perform_later).with(rss_feed_url_id: "uuid-1")
      expect(fetch_rss_feed_job).to receive(:perform_later).with(rss_feed_url_id: "uuid-2")
      expect(fetch_rss_feed_job).to receive(:perform_later).with(rss_feed_url_id: "uuid-3")

      service.call
    end

    context "when there are no RSS feed URLs" do
      it "does not enqueue any jobs" do
        expect(rss_feed_url_model).to receive(:all).and_return([])

        expect(fetch_rss_feed_job).not_to receive(:perform_later)

        service.call
      end
    end
  end
end
