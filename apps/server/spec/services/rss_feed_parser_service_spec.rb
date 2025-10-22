require "rails_helper"

RSpec.describe RssFeedParserService do
  describe "#call" do
    let(:xml_parser) { double(:xml_parser) }
    let(:service) { described_class.new(xml_parser: xml_parser) }
    let(:xml_string) { File.read(Rails.root.join("spec/fixtures/nasa_rss_feed.xml")) }

    it "parses feed metadata and items correctly" do
      parsed_doc = Nokogiri::XML(xml_string)

      expect(xml_parser).to receive(:parse).with(xml_string).and_return(parsed_doc)

      result = service.call(xml_string)

      expect(result[:feed]).to eq(
        title: "NASA Image of the Day",
        description: "The latest NASA \"Image of the Day\" image.",
        link: "https://www.nasa.gov/image-of-the-day/"
      )

      expect(result[:items].length).to eq(2)

      expect(result[:items][0]).to eq(
        title: "Jupiter's Volcanic Moon Io",
        link: "https://www.nasa.gov/image-detail/nasa-october-2025-4k-3840x2160/",
        description: "During its close flyby of Jupiter's moon Io on December 30, 2023, NASA's Juno spacecraft captured some of the most detailed imagery ever of Io's volcanic surface.",
        content: "During its close flyby of Jupiter's moon Io on December 30, 2023, NASA's Juno spacecraft captured some of the most detailed imagery ever of Io's volcanic surface. The Juno spacecraft has been orbiting Jupiter since 2016, providing unprecedented views of the gas giant and its moons.",
        guid: "https://www.nasa.gov/image-detail/nasa-october-2025-4k-3840x2160/",
        image: "https://www.nasa.gov/wp-content/uploads/2025/09/nasa-october-2025-4k-3840x2160-1.jpg"
      )

      expect(result[:items][1]).to eq(
        title: "Hubble Surveys Cloudy Cluster",
        link: "https://www.nasa.gov/image-detail/hubble-lmc-n44c-potw2536a/",
        description: "This NASA/ESA Hubble Space Telescope image features the nebula LMC N44C.",
        content: "This NASA/ESA Hubble Space Telescope image features the nebula LMC N44C. Located in the Large Magellanic Cloud, this emission nebula is approximately 160,000 light-years away from Earth in the constellation Dorado.",
        guid: "https://www.nasa.gov/image-detail/hubble-lmc-n44c-potw2536a/",
        image: "https://www.nasa.gov/wp-content/uploads/2025/09/hubble-lmc-n44c-potw2536a.jpg"
      )
    end
  end
end
