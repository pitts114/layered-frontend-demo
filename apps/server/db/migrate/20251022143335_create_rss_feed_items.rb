class CreateRssFeedItems < ActiveRecord::Migration[8.0]
  def change
    create_table :rss_feed_items, id: :uuid do |t|
      t.references :rss_feed, null: false, foreign_key: true, type: :uuid, index: true
      t.string :title
      t.string :link
      t.text :description
      t.text :content
      t.string :guid
      t.string :image

      t.timestamps
    end

    add_index :rss_feed_items, :guid
    add_index :rss_feed_items, :title
    add_index :rss_feed_items, :description
  end
end
