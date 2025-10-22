class CreateRssFeedJob < ApplicationJob
  queue_as :default

  def perform(rss_feed_url_id:, title:, description:, link:)
    CreateRssFeedService.new.call(
      rss_feed_url_id: rss_feed_url_id,
      title: title,
      description: description,
      link: link
    )
  end
end
