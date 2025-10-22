class CreateRssFeedItemJob < ApplicationJob
  queue_as :default

  def perform(rss_feed_id:, title:, link:, description:, guid:, image:)
    CreateRssFeedItemService.new.call(
      rss_feed_id: rss_feed_id,
      title: title,
      link: link,
      description: description,
      guid: guid,
      image: image
    )
  end
end
