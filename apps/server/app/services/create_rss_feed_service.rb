class CreateRssFeedService
  def initialize(rss_feed_model: RssFeed)
    @rss_feed_model = rss_feed_model
  end

  def call(rss_feed_url_id:, title:, description:, link:)
    @rss_feed_model.find_or_create_by(
      rss_feed_url_id: rss_feed_url_id,
      title: title,
      description: description,
      link: link
    )
  end
end
