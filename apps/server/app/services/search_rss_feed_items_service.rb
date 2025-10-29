class SearchRssFeedItemsService
  def call(query:)
    return RssFeedItem.none if query.blank?

    RssFeedItem
      .joins(:rss_feed)
      .where(
        "rss_feeds.title ILIKE :term OR rss_feed_items.title ILIKE :term OR rss_feed_items.description ILIKE :term",
        term: "%#{sanitize_query(query)}%"
      )
      .order(created_at: :desc)
  end

  private

  def sanitize_query(query)
    RssFeedItem.sanitize_sql_like(query)
  end
end
