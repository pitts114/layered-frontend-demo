require "rails_helper"

RSpec.describe RssFeedClient do
  describe "#fetch" do
    let(:http_client) { double(:http_client) }
    let(:client) { described_class.new(http_client: http_client) }
    let(:url) { "https://www.nasa.gov/feeds/iotd-feed/" }
    let(:xml_content) { "<rss><channel><title>NASA</title></channel></rss>" }
    let(:http_instance) { double(:http_instance) }

    context "when the request is successful" do
      it "returns the response body" do
        response = double(:response, is_a?: true, body: xml_content)
        uri = URI(url)

        expect(http_client).to receive(:new).with(uri.host, uri.port).and_return(http_instance)
        expect(http_instance).to receive(:use_ssl=).with(true)
        expect(http_instance).to receive(:verify_mode=).with(OpenSSL::SSL::VERIFY_NONE)
        expect(http_instance).to receive(:request).and_return(response)
        expect(response).to receive(:is_a?).with(Net::HTTPSuccess).and_return(true)

        result = client.fetch(url)

        expect(result).to eq(xml_content)
      end
    end

    context "when the request fails" do
      it "raises an error" do
        response = double(:response, is_a?: false, code: "404")
        uri = URI(url)

        expect(http_client).to receive(:new).with(uri.host, uri.port).and_return(http_instance)
        expect(http_instance).to receive(:use_ssl=).with(true)
        expect(http_instance).to receive(:verify_mode=).with(OpenSSL::SSL::VERIFY_NONE)
        expect(http_instance).to receive(:request).and_return(response)
        expect(response).to receive(:is_a?).with(Net::HTTPSuccess).and_return(false)

        expect { client.fetch(url) }.to raise_error("HTTP request failed with status 404")
      end
    end

    context "when using HTTP (not HTTPS)" do
      let(:url) { "http://example.com/feed.xml" }

      it "does not enable SSL" do
        response = double(:response, is_a?: true, body: xml_content)
        uri = URI(url)

        expect(http_client).to receive(:new).with(uri.host, uri.port).and_return(http_instance)
        expect(http_instance).to receive(:use_ssl=).with(false)
        expect(http_instance).not_to receive(:verify_mode=)
        expect(http_instance).to receive(:request).and_return(response)
        expect(response).to receive(:is_a?).with(Net::HTTPSuccess).and_return(true)

        result = client.fetch(url)

        expect(result).to eq(xml_content)
      end
    end
  end
end
