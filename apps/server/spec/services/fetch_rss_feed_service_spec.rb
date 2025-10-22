require "rails_helper"

RSpec.describe FetchRssFeedService do
  describe "#call" do
    let(:rss_feed_client) { double(:rss_feed_client) }
    let(:parser_service) { double(:parser_service) }
    let(:create_feed_service) { double(:create_feed_service) }
    let(:create_item_service) { double(:create_item_service) }
    let(:rss_feed_url_model) { double(:rss_feed_url_model) }

    let(:service) do
      described_class.new(
        rss_feed_client: rss_feed_client,
        parser_service: parser_service,
        create_feed_service: create_feed_service,
        create_item_service: create_item_service,
        rss_feed_url_model: rss_feed_url_model
      )
    end

    let(:url) { "https://www.nasa.gov/feeds/iotd-feed/" }
    let(:rss_feed_url_id) { "url-uuid-123" }
    let(:rss_feed_url) { double(:rss_feed_url, url: url) }
    let(:xml_string) { "<rss>...</rss>" }

    let(:parsed_data) do
      {
        feed: {
          title: "NASA Image of the Day",
          description: "The latest NASA Image of the Day",
          link: "https://www.nasa.gov/image-of-the-day/"
        },
        items: [
          {
            title: "Jupiter's Volcanic Moon Io",
            link: "https://www.nasa.gov/image-detail/io/",
            description: "Juno spacecraft captured imagery",
            content: "Full article content about Io",
            guid: "guid-1",
            image: "https://www.nasa.gov/image1.jpg"
          },
          {
            title: "Hubble Surveys Cloudy Cluster",
            link: "https://www.nasa.gov/image-detail/hubble/",
            description: "Hubble Space Telescope image",
            content: "Full article content about Hubble",
            guid: "guid-2",
            image: "https://www.nasa.gov/image2.jpg"
          }
        ]
      }
    end

    let(:feed) { double(:feed, id: "feed-uuid-123") }
    let(:feed_item) { double(:feed_item) }

    it "fetches, parses, creates feed and items" do
      # Step 0: Look up RSS feed URL
      expect(rss_feed_url_model).to receive(:find).with(rss_feed_url_id).and_return(rss_feed_url)

      # Step 1: Fetch XML
      expect(rss_feed_client).to receive(:fetch).with(url).and_return(xml_string)

      # Step 2: Parse XML
      expect(parser_service).to receive(:call).with(xml_string).and_return(parsed_data)

      # Step 3: Create feed
      expect(create_feed_service).to receive(:call).with(
        rss_feed_url_id: rss_feed_url_id,
        title: "NASA Image of the Day",
        description: "The latest NASA Image of the Day",
        link: "https://www.nasa.gov/image-of-the-day/"
      ).and_return(feed)

      # Step 4: Create items
      expect(create_item_service).to receive(:call).with(
        rss_feed_id: "feed-uuid-123",
        title: "Jupiter's Volcanic Moon Io",
        link: "https://www.nasa.gov/image-detail/io/",
        description: "Juno spacecraft captured imagery",
        content: "Full article content about Io",
        guid: "guid-1",
        image: "https://www.nasa.gov/image1.jpg"
      ).and_return(feed_item)

      expect(create_item_service).to receive(:call).with(
        rss_feed_id: "feed-uuid-123",
        title: "Hubble Surveys Cloudy Cluster",
        link: "https://www.nasa.gov/image-detail/hubble/",
        description: "Hubble Space Telescope image",
        content: "Full article content about Hubble",
        guid: "guid-2",
        image: "https://www.nasa.gov/image2.jpg"
      ).and_return(feed_item)

      result = service.call(rss_feed_url_id: rss_feed_url_id)

      expect(result).to eq(feed)
    end
  end
end
