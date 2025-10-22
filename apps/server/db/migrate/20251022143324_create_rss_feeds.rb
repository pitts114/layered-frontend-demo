class CreateRssFeeds < ActiveRecord::Migration[8.0]
  def change
    create_table :rss_feeds, id: :uuid do |t|
      t.references :rss_feed_url, null: false, foreign_key: true, type: :uuid, index: { unique: true }
      t.string :title, null: false
      t.text :description, null: false
      t.string :link, null: false

      t.timestamps
    end
  end
end
