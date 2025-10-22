class FetchRssFeedsService
  def initialize(rss_feed_url_model: RssFeedUrl, fetch_rss_feed_job: FetchRssFeedJob)
    @rss_feed_url_model = rss_feed_url_model
    @fetch_rss_feed_job = fetch_rss_feed_job
  end

  def call
    rss_feed_urls = @rss_feed_url_model.all

    rss_feed_urls.each do |rss_feed_url|
      @fetch_rss_feed_job.perform_later(rss_feed_url_id: rss_feed_url.id)
    end
  end
end
