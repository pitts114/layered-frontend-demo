class AddRssFeedUrlService
  def initialize(rss_feed_url_model: RssFeedUrl, fetch_rss_feed_job: FetchRssFeedJob)
    @rss_feed_url_model = rss_feed_url_model
    @fetch_rss_feed_job = fetch_rss_feed_job
  end

  def call(url:)
    rss_feed_url = @rss_feed_url_model.find_or_create_by(url: url)

    @fetch_rss_feed_job.perform_later(rss_feed_url_id: rss_feed_url.id)

    rss_feed_url
  end
end
