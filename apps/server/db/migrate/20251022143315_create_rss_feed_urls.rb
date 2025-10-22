class CreateRssFeedUrls < ActiveRecord::Migration[8.0]
  def change
    create_table :rss_feed_urls, id: :uuid do |t|
      t.string :url, null: false

      t.timestamps
    end

    add_index :rss_feed_urls, :url, unique: true
  end
end
