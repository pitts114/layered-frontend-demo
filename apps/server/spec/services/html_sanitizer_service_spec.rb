require "rails_helper"

RSpec.describe HtmlSanitizerService do
  subject(:service) { described_class.new }

  describe "#call" do
    it "returns nil when input is nil" do
      expect(service.call(nil)).to be_nil
    end

    it "returns empty string when input is empty" do
      expect(service.call("")).to eq("")
    end

    it "allows safe HTML tags" do
      html = "<p>This is a <strong>paragraph</strong> with <em>emphasis</em>.</p>"
      result = service.call(html)
      expect(result).to include("<p>")
      expect(result).to include("<strong>")
      expect(result).to include("<em>")
    end

    it "removes dangerous script tags" do
      html = "<p>Safe content</p><script>alert('xss')</script>"
      result = service.call(html)
      expect(result).not_to include("<script>")
      expect(result).to include("<p>")
    end

    it "removes onclick and other dangerous attributes" do
      html = '<a href="http://example.com" onclick="alert(\'xss\')">Link</a>'
      result = service.call(html)
      expect(result).not_to include("onclick")
      expect(result).to include("href")
    end

    it "allows images with src and alt attributes" do
      html = '<img src="https://example.com/image.jpg" alt="Test image">'
      result = service.call(html)
      expect(result).to include("src=")
      expect(result).to include("alt=")
    end

    it "allows links with href attribute" do
      html = '<a href="https://example.com">Click here</a>'
      result = service.call(html)
      expect(result).to include("href=")
      expect(result).to include("Click here")
    end

    it "allows heading tags" do
      html = "<h1>Title</h1><h2>Subtitle</h2>"
      result = service.call(html)
      expect(result).to include("<h1>")
      expect(result).to include("<h2>")
    end

    it "allows lists" do
      html = "<ul><li>Item 1</li><li>Item 2</li></ul>"
      result = service.call(html)
      expect(result).to include("<ul>")
      expect(result).to include("<li>")
    end

    it "removes style tags" do
      html = "<style>body { background: red; }</style><p>Content</p>"
      result = service.call(html)
      expect(result).not_to include("<style>")
      expect(result).to include("<p>")
    end

    it "removes iframe tags" do
      html = '<iframe src="https://evil.com"></iframe><p>Content</p>'
      result = service.call(html)
      expect(result).not_to include("<iframe>")
      expect(result).to include("<p>")
    end

    it "handles complex nested HTML" do
      html = <<~HTML
        <div>
          <h2>Article Title</h2>
          <p>This is a <strong>bold</strong> statement with a <a href="https://example.com">link</a>.</p>
          <ul>
            <li>First item</li>
            <li>Second item</li>
          </ul>
        </div>
      HTML
      result = service.call(html)
      expect(result).to include("<h2>")
      expect(result).to include("<strong>")
      expect(result).to include("<a href=")
      expect(result).to include("<ul>")
      expect(result).to include("<li>")
    end
  end
end
