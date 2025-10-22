class SearchController < ApplicationController
  def index
    results = SearchRssFeedItemsService.new.call(query: params[:q])

    render json: {
      results: results.as_json(include: { rss_feed: { only: [ :id, :title, :description, :link ] } }),
      count: results.count
    }
  end
end
