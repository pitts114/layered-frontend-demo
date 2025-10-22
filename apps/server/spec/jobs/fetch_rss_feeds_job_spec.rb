require "rails_helper"

RSpec.describe FetchRssFeedsJob, type: :job do
  describe "#perform" do
    it "calls FetchRssFeedsService" do
      service = double(:service)

      expect(FetchRssFeedsService).to receive(:new).and_return(service)
      expect(service).to receive(:call)

      described_class.new.perform
    end
  end
end
