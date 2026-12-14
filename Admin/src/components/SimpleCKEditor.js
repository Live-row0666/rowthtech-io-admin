import React, { useEffect, useRef } from "react";

/**
 * Lightweight CKEditor wrapper for simple editors (no font/image plugins).
 * Uses window.CKEDITOR loaded from CDN in public/index.html.
 *
 * Props:
 *   data       – initial HTML string
 *   onChange   – (htmlString) => void
 *   disabled   – boolean
 *   toolbar    – optional array of toolbar items
 */
const SimpleCKEditor = ({ data, onChange, disabled, toolbar }) => {
  const containerRef = useRef(null);
  const editorRef    = useRef(null);

  const defaultToolbar = [
    "heading", "|",
    "bold", "italic", "link",
    "bulletedList", "numberedList", "|",
    "blockQuote", "undo", "redo",
  ];

  useEffect(() => {
    let cancelled = false;

    const init = () => {
      if (cancelled) return;
      const CK = window.CKEDITOR;
      if (!CK || !CK.ClassicEditor) {
        setTimeout(init, 100);
        return;
      }

      const {
        ClassicEditor, Essentials, Paragraph, Bold, Italic,
        Underline, Heading, Link, List, BlockQuote, Undo,
      } = CK;

      ClassicEditor.create(containerRef.current, {
        plugins: [
          Essentials, Paragraph, Bold, Italic,
          Underline, Heading, Link, List, BlockQuote, Undo,
        ],
        toolbar: toolbar || defaultToolbar,
        initialData: data || "",
      })
        .then((editor) => {
          if (cancelled) { editor.destroy(); return; }
          editorRef.current = editor;
          if (disabled) editor.enableReadOnlyMode("disabled");
          editor.model.document.on("change:data", () => {
            if (onChange) onChange(editor.getData());
          });
        })
        .catch((err) => console.error("SimpleCKEditor init error:", err));
    };

    init();

    return () => {
      cancelled = true;
      if (editorRef.current) {
        editorRef.current.destroy().catch(() => {});
        editorRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external data changes (edit mode re-open)
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (editor.getData() !== data) editor.setData(data || "");
  }, [data]);

  return <div ref={containerRef} />;
};

export default SimpleCKEditor;
