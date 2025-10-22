class FeedController < ApplicationController
  def index
    results = GetRssFeedItemsService.new.call

    render json: {
      results: results.as_json(include: { rss_feed: { only: [ :id, :title, :description, :link ] } }),
      count: results.count
    }
  end
end
