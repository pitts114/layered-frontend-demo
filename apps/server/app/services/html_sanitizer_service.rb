class HtmlSanitizerService
  include ActionView::Helpers::SanitizeHelper

  # Allowed tags for RSS feed content
  ALLOWED_TAGS = %w[
    p br strong em b i u a ul ol li blockquote code pre
    h1 h2 h3 h4 h5 h6 img span div
  ].freeze

  # Allowed attributes for the tags
  ALLOWED_ATTRIBUTES = %w[
    href src alt title class
  ].freeze

  def call(html_content)
    return nil if html_content.nil?
    return "" if html_content.empty?

    sanitize(
      html_content,
      tags: ALLOWED_TAGS,
      attributes: ALLOWED_ATTRIBUTES
    )
  end
end
