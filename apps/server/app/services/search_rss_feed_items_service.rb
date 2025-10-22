class SearchRssFeedItemsService
  def initialize(rss_feed_item_model: RssFeedItem)
    @rss_feed_item_model = rss_feed_item_model
  end

  def call(query:)
    return @rss_feed_item_model.none if query.blank?

    @rss_feed_item_model
      .joins(:rss_feed)
      .where(
        "rss_feeds.title ILIKE :term OR rss_feed_items.title ILIKE :term OR rss_feed_items.description ILIKE :term",
        term: "%#{sanitize_query(query)}%"
      )
      .order(created_at: :desc)
  end

  private

  def sanitize_query(query)
    @rss_feed_item_model.sanitize_sql_like(query)
  end
end
