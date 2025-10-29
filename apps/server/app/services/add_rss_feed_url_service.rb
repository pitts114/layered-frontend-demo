class AddRssFeedUrlService
  def call(url:)
    rss_feed_url = RssFeedUrl.find_or_create_by(url: url)

    FetchRssFeedJob.perform_later(rss_feed_url_id: rss_feed_url.id)

    rss_feed_url
  end
end
