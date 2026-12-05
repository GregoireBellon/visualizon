import sanitizeHtml from "sanitize-html";

const presentationalTags = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "a",
  "ul",
  "ol",
  "li",
  "blockquote",
  "h2",
  "h3",
  "h4",
  "pre",
  "code",
  "hr",
];

export function cleanRichText(html: string) {
  return sanitizeHtml(html, {
    allowedTags: presentationalTags,
    allowedAttributes: { a: ["href", "title"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  });
}
