class RssFeedUrl < ApplicationRecord
  has_one :rss_feed, dependent: :destroy

  validates :url, presence: true, uniqueness: true
end
