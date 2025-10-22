require "clockwork"
require "./config/boot"
require "./config/environment"

module Clockwork
  handler do |job|
    puts "Running #{job}"
  end

  # Fetch RSS feeds every minute
  every(1.minute, "FetchRssFeedsJob") do
    FetchRssFeedsJob.perform_later
  end
end
