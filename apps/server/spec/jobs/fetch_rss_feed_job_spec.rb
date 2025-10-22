require "rails_helper"

RSpec.describe FetchRssFeedJob, type: :job do
  describe "#perform" do
    let(:params) do
      {
        rss_feed_url_id: "url-uuid-123"
      }
    end

    it "calls FetchRssFeedService with correct parameters" do
      service = double(:service)

      expect(FetchRssFeedService).to receive(:new).and_return(service)
      expect(service).to receive(:call).with(
        rss_feed_url_id: "url-uuid-123"
      )

      described_class.new.perform(**params)
    end
  end
end
