class FetchRssFeedService
  def initialize(
    rss_feed_client: RssFeedClient.new,
    parser_service: RssFeedParserService.new,
    create_feed_service: CreateRssFeedService.new,
    create_item_service: CreateRssFeedItemService.new,
    rss_feed_url_model: RssFeedUrl
  )
    @rss_feed_client = rss_feed_client
    @parser_service = parser_service
    @create_feed_service = create_feed_service
    @create_item_service = create_item_service
    @rss_feed_url_model = rss_feed_url_model
  end

  def call(rss_feed_url_id:)
    # Look up the RSS feed URL
    rss_feed_url = @rss_feed_url_model.find(rss_feed_url_id)

    # Fetch XML from URL
    xml = @rss_feed_client.fetch(rss_feed_url.url)

    # Parse XML into structured data
    parsed_data = @parser_service.call(xml)

    # Create or find the feed
    feed = @create_feed_service.call(
      rss_feed_url_id: rss_feed_url_id,
      title: parsed_data[:feed][:title],
      description: parsed_data[:feed][:description],
      link: parsed_data[:feed][:link]
    )

    # Create or find each feed item
    parsed_data[:items].each do |item_data|
      @create_item_service.call(
        rss_feed_id: feed.id,
        title: item_data[:title],
        link: item_data[:link],
        description: item_data[:description],
        content: item_data[:content],
        guid: item_data[:guid],
        image: item_data[:image]
      )
    end

    feed
  end
end
