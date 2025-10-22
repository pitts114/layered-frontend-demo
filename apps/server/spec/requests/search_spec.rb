require "rails_helper"

RSpec.describe "Search", type: :request do
  describe "GET /search" do
    let(:service) { double(:service) }
    let(:query) { "nasa" }

    before do
      allow(SearchRssFeedItemsService).to receive(:new).and_return(service)
    end

    it "calls SearchRssFeedItemsService and returns JSON results" do
      rss_feed = double(
        :rss_feed,
        id: "feed-uuid-123",
        title: "NASA Feed",
        description: "NASA news",
        link: "https://nasa.gov"
      )

      rss_feed_item = double(
        :rss_feed_item,
        id: "item-uuid-123",
        title: "NASA discovers water on Mars",
        description: "Amazing discovery",
        content: "Full article content about water on Mars",
        link: "https://nasa.gov/article",
        guid: "guid-123",
        image: "https://nasa.gov/image.jpg",
        created_at: Time.current,
        rss_feed: rss_feed
      )

      results = [ rss_feed_item ]

      expect(service).to receive(:call).with(query: query).and_return(results)
      expect(results).to receive(:count).and_return(1)
      expect(results).to receive(:as_json).with(
        include: { rss_feed: { only: [ :id, :title, :description, :link ] } }
      ).and_return(
        [
          {
            "id" => "item-uuid-123",
            "title" => "NASA discovers water on Mars",
            "description" => "Amazing discovery",
            "content" => "Full article content about water on Mars",
            "link" => "https://nasa.gov/article",
            "guid" => "guid-123",
            "image" => "https://nasa.gov/image.jpg",
            "rss_feed" => {
              "id" => "feed-uuid-123",
              "title" => "NASA Feed",
              "description" => "NASA news",
              "link" => "https://nasa.gov"
            }
          }
        ]
      )

      get search_path, params: { q: query }

      expect(response).to have_http_status(:success)
      expect(response.content_type).to match(/application\/json/)

      json_response = JSON.parse(response.body)
      expect(json_response["count"]).to eq(1)
      expect(json_response["results"]).to be_an(Array)
      expect(json_response["results"].first["title"]).to eq("NASA discovers water on Mars")
      expect(json_response["results"].first["rss_feed"]["title"]).to eq("NASA Feed")
    end

    it "returns empty results when query is blank" do
      empty_results = []

      expect(service).to receive(:call).with(query: "").and_return(empty_results)
      expect(empty_results).to receive(:count).and_return(0)
      expect(empty_results).to receive(:as_json).with(
        include: { rss_feed: { only: [ :id, :title, :description, :link ] } }
      ).and_return([])

      get search_path, params: { q: "" }

      expect(response).to have_http_status(:success)

      json_response = JSON.parse(response.body)
      expect(json_response["count"]).to eq(0)
      expect(json_response["results"]).to eq([])
    end
  end
end
