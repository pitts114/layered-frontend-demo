require "rails_helper"

RSpec.describe CreateRssFeedJob, type: :job do
  describe "#perform" do
    let(:params) do
      {
        rss_feed_url_id: "url-uuid-123",
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      }
    end

    it "calls CreateRssFeedService with correct parameters" do
      service = double(:service)

      expect(CreateRssFeedService).to receive(:new).and_return(service)
      expect(service).to receive(:call).with(
        rss_feed_url_id: "url-uuid-123",
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      )

      described_class.new.perform(**params)
    end
  end
end
