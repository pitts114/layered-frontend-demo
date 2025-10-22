class GetRssFeedItemsService
  def initialize(rss_feed_item_model: RssFeedItem)
    @rss_feed_item_model = rss_feed_item_model
  end

  def call
    @rss_feed_item_model
      .includes(:rss_feed)
      .order(created_at: :desc)
  end
end
