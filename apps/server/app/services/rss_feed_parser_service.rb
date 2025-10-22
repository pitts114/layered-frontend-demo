require "nokogiri"

class RssFeedParserService
  def initialize(xml_parser: Nokogiri::XML, sanitizer: HtmlSanitizerService.new)
    @xml_parser = xml_parser
    @sanitizer = sanitizer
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
      raw_description = item.at_css("description")&.text
      raw_content = item.at_xpath("content:encoded")&.text

      {
        title: item.at_css("title")&.text,
        link: item.at_css("link")&.text,
        description: @sanitizer.call(raw_description),
        content: @sanitizer.call(raw_content),
        guid: item.at_css("guid")&.text,
        image: item.at_css("enclosure")&.[]("url")
      }
    end
  end
end
