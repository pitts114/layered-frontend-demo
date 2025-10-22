class RssFeed < ApplicationRecord
  belongs_to :rss_feed_url
  has_many :rss_feed_items, dependent: :destroy

  validates :title, presence: true
  validates :description, presence: true
  validates :link, presence: true
end
