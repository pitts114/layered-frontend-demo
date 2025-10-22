require "net/http"
require "uri"

class RssFeedClient
  def initialize(http_client: Net::HTTP)
    @http_client = http_client
  end

  def fetch(url)
    uri = URI(url)

    http = @http_client.new(uri.host, uri.port)
    http.use_ssl = (uri.scheme == "https")
    http.verify_mode = OpenSSL::SSL::VERIFY_NONE if uri.scheme == "https"

    request = Net::HTTP::Get.new(uri.request_uri)
    response = http.request(request)

    raise "HTTP request failed with status #{response.code}" unless response.is_a?(Net::HTTPSuccess)

    response.body
  end
end
