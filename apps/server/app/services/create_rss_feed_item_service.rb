class CreateRssFeedItemService
  def initialize(rss_feed_item_model: RssFeedItem)
    @rss_feed_item_model = rss_feed_item_model
  end

  def call(rss_feed_id:, title:, link:, description:, content:, guid:, image:)
    @rss_feed_item_model.find_or_create_by(
      rss_feed_id: rss_feed_id,
      title: title,
      link: link,
      description: description,
      content: content,
      guid: guid,
      image: image
    )
  end
end
