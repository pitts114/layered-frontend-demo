require "rails_helper"

RSpec.describe AddRssFeedUrlService do
  describe "#call" do
    let(:service) { described_class.new }
    let(:url) { "https://www.nasa.gov/feeds/iotd-feed/" }

    it "finds or creates the RSS feed URL and enqueues a fetch job" do
      expect(RssFeedUrl).to receive(:find_or_create_by).with(url: url).and_call_original
      expect(FetchRssFeedJob).to receive(:perform_later)

      result = service.call(url: url)

      expect(result).to be_a(RssFeedUrl)
      expect(result.url).to eq(url)
    end

    it "returns the RSS feed URL record" do
      allow(FetchRssFeedJob).to receive(:perform_later)

      result = service.call(url: url)

      expect(result).to be_a(RssFeedUrl)
      expect(result.url).to eq(url)
    end

    it "does not create duplicate URLs" do
      allow(FetchRssFeedJob).to receive(:perform_later)

      first_result = service.call(url: url)
      second_result = service.call(url: url)

      expect(first_result.id).to eq(second_result.id)
    end
  end
end
