require "net/http"
require "uri"

class RssFeedClient
  def initialize(http_client: Net::HTTP)
    @http_client = http_client
  end

  def fetch(url)
    uri = URI(url)
    response = @http_client.get_response(uri)

    raise "HTTP request failed with status #{response.code}" unless response.is_a?(Net::HTTPSuccess)

    response.body
  end
end
