require 'rails_helper'

RSpec.describe RssFeed, type: :model do
  it "creates a valid RssFeed" do
    rss_feed_url = RssFeedUrl.create!(url: "https://example.com/feed")

    rss_feed = RssFeed.new(
      rss_feed_url: rss_feed_url,
      title: "Example Feed",
      description: "An example RSS feed",
      link: "https://example.com"
    )

    expect(rss_feed).to be_valid
  end
end
