/**
 * CKEditor default "Heading 3" maps to <h4> (h1 reserved for page title).
 * Align dropdown labels with the HTML tags saved to the API.
 */
export const editorHeadingConfig = {
  options: [
    { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
    { model: "heading1", view: "h2", title: "Heading 2", class: "ck-heading_heading1" },
    { model: "heading2", view: "h3", title: "Heading 3", class: "ck-heading_heading2" },
    { model: "heading3", view: "h4", title: "Heading 4", class: "ck-heading_heading3" },
  ],
};
