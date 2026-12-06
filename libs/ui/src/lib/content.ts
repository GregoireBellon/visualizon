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

export function plainText(html: string) {
  const escapedCharacters = { amp: "&", lt: "<", gt: ">" };
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "div", "li", "blockquote", "h1", "h2", "h3", "h4", "h5", "h6", "pre"],
    allowedAttributes: {},
  })
    .replace(/<[^>]+>/g, " ")
    .replace(
      /&(amp|lt|gt);/g,
      (_, entity: keyof typeof escapedCharacters) => escapedCharacters[entity],
    )
    .replace(/\s+/g, " ")
    .trim();
}
