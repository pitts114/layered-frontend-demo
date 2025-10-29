class CreateRssFeedItemService
  def call(rss_feed_id:, title:, link:, description:, content:, guid:, image:)
    RssFeedItem.find_or_create_by(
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
