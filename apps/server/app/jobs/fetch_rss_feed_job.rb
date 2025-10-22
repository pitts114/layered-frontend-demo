class FetchRssFeedJob < ApplicationJob
  queue_as :default

  def perform(rss_feed_url_id:)
    FetchRssFeedService.new.call(
      rss_feed_url_id: rss_feed_url_id
    )
  end
end
