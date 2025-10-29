class FetchRssFeedsService
  def call
    rss_feed_urls = RssFeedUrl.all

    rss_feed_urls.each do |rss_feed_url|
      FetchRssFeedJob.perform_later(rss_feed_url_id: rss_feed_url.id)
    end
  end
end
