require "nokogiri"

class RssFeedParserService
  def initialize(xml_parser: Nokogiri::XML)
    @xml_parser = xml_parser
  end

  def call(xml_string)
    doc = @xml_parser.parse(xml_string)

    {
      feed: parse_feed_metadata(doc),
      items: parse_feed_items(doc)
    }
  end

  private

  def parse_feed_metadata(doc)
    channel = doc.at_css("channel")

    {
      title: channel.at_css("title")&.text,
      description: channel.at_css("description")&.text,
      link: channel.at_css("link")&.text
    }
  end

  def parse_feed_items(doc)
    doc.css("item").map do |item|
      {
        title: item.at_css("title")&.text,
        link: item.at_css("link")&.text,
        description: item.at_css("description")&.text,
        content: item.at_xpath("content:encoded")&.text,
        guid: item.at_css("guid")&.text,
        image: item.at_css("enclosure")&.[]("url")
      }
    end
  end
end
