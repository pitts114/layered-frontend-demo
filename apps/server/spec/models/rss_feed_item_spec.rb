require 'rails_helper'

RSpec.describe RssFeedItem, type: :model do
  it "creates a valid RssFeedItem" do
    rss_feed_url = RssFeedUrl.create!(url: "https://example.com/feed")
    rss_feed = RssFeed.create!(
      rss_feed_url: rss_feed_url,
      title: "Example Feed",
      description: "An example RSS feed",
      link: "https://example.com"
    )

    rss_feed_item = RssFeedItem.new(
      rss_feed: rss_feed,
      title: "Example Item",
      link: "https://example.com/item1",
      description: "This is an example item.",
      guid: "item1-guid",
      image: "https://example.com/image.jpg"
    )

    expect(rss_feed_item).to be_valid
  end
end
