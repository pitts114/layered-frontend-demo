require "rails_helper"

RSpec.describe "RssFeedUrls", type: :request do
  describe "GET /" do
    it "redirects to RSS feed URLs index" do
      get root_path

      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /rss_feed_urls" do
    it "renders the index template" do
      get rss_feed_urls_path

      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /rss_feed_urls/new" do
    it "renders the new template" do
      get new_rss_feed_url_path

      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /rss_feed_urls" do
    let(:url) { "https://www.nasa.gov/feeds/iotd-feed/" }

    it "calls AddRssFeedUrlService and redirects with success message" do
      service = double(:service)

      expect(AddRssFeedUrlService).to receive(:new).and_return(service)
      expect(service).to receive(:call).with(url: url)

      post rss_feed_urls_path, params: { url: url }

      expect(response).to redirect_to(new_rss_feed_url_path)
      expect(flash[:notice]).to eq("RSS feed URL submitted successfully")
    end

    context "when an error occurs" do
      it "redirects with error message" do
        service = double(:service)

        expect(AddRssFeedUrlService).to receive(:new).and_return(service)
        expect(service).to receive(:call).and_raise(StandardError.new("Something went wrong"))

        post rss_feed_urls_path, params: { url: url }

        expect(response).to redirect_to(new_rss_feed_url_path)
        expect(flash[:alert]).to eq("Error: Something went wrong")
      end
    end
  end
end
