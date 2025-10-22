class FetchRssFeedsJob < ApplicationJob
  queue_as :default

  def perform
    FetchRssFeedsService.new.call
  end
end
