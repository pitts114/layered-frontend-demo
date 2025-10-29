class GetRssFeedItemsService
  def call
    RssFeedItem
      .includes(:rss_feed)
      .order(created_at: :desc)
  end
end
