require 'rails_helper'

RSpec.describe RssFeedUrl, type: :model do
  it "creates a valid RssFeedUrl" do
    rss_feed_url = RssFeedUrl.new(url: "https://example.com/feed")

    expect(rss_feed_url).to be_valid
  end
end
