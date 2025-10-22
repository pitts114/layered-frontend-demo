class RssFeedUrlsController < ApplicationController
  def index
    @rss_feed_urls = RssFeedUrl.all.order(created_at: :desc)
  end

  def new
  end

  def create
    AddRssFeedUrlService.new.call(url: params[:url])

    flash[:notice] = "RSS feed URL submitted successfully"
    redirect_to new_rss_feed_url_path
  rescue StandardError => e
    flash[:alert] = "Error: #{e.message}"
    redirect_to new_rss_feed_url_path
  end
end
