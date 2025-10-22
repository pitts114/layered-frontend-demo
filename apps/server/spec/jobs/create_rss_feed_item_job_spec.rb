require "rails_helper"

RSpec.describe CreateRssFeedItemJob, type: :job do
  describe "#perform" do
    let(:params) do
      {
        rss_feed_id: "feed-uuid-123",
        title: "Test Article",
        link: "https://example.com/article",
        description: "Article description",
        guid: "unique-guid-123",
        image: "https://example.com/image.jpg"
      }
    end

    it "calls CreateRssFeedItemService with correct parameters" do
      service = instance_double(CreateRssFeedItemService)

      expect(CreateRssFeedItemService).to receive(:new).and_return(service)
      expect(service).to receive(:call).with(
        rss_feed_id: "feed-uuid-123",
        title: "Test Article",
        link: "https://example.com/article",
        description: "Article description",
        guid: "unique-guid-123",
        image: "https://example.com/image.jpg"
      )

      described_class.new.perform(**params)
    end
  end
end
