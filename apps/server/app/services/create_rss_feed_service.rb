class CreateRssFeedService
  def call(rss_feed_url_id:, title:, description:, link:)
    RssFeed.find_or_create_by(
      rss_feed_url_id: rss_feed_url_id,
      title: title,
      description: description,
      link: link
    )
  end
end
