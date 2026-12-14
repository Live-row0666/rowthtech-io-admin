/**
 * CKEditor shows blockquotes in italic via editor CSS (.ck-content blockquote),
 * but getData() outputs plain <blockquote><p>...</p></blockquote> without markup.
 * This adds explicit font-style so the API/database preserves what authors see.
 */
export function serializeEditorHtml(html) {
  if (!html?.trim()) return html || "";

  const doc = new DOMParser().parseFromString(html, "text/html");

  doc.body.querySelectorAll("blockquote").forEach((blockquote) => {
    const style = blockquote.getAttribute("style") || "";
    if (!/font-style\s*:\s*italic/i.test(style)) {
      const trimmed = style.trim().replace(/;+\s*$/, "");
      blockquote.setAttribute(
        "style",
        trimmed ? `${trimmed}; font-style: italic` : "font-style: italic",
      );
    }
  });

  return doc.body.innerHTML;
}
