import React, { useState, useRef, forwardRef, useImperativeHandle } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { Spinner } from "react-bootstrap";
import { editorHeadingConfig } from "../ckeditor/editorConfig";
import { serializeEditorHtml } from "../utils/editorHtml";
import Config from "../config";

const editorConfig = {
  heading: editorHeadingConfig,
  image: {
    upload: {
      types: ["png", "jpeg", "jpg", "gif", "bmp", "webp", "tiff", "svg", "svg+xml"],
    },
  },
  toolbar: {
    items: [
      'heading',
      'fontSize',
      '|',
      'bold',
      'italic',
      'underline',
      '|',
      'link',
      'bulletedList',
      'numberedList',
      '|',
      'blockQuote',
      '|',
      'imageUpload',
      'mediaEmbed',
      '|',
      'undo',
      'redo'
    ],
    shouldNotGroupWhenFull: false,
  },
  fontSize: {
    options: [12, 14, 16, 18, 20, 24, 30, 36]
  },
  list: {
    properties: {
      styles: true,
      startIndex: true,
      reversed: true,
    },
  },
};

// Custom UploadAdapter for CKEditor image upload (no width/height or size restrictions)
class UploadAdapter {
  constructor(loader, onError, onLoading) {
    this.loader = loader;
    this.xhr = null;
    this.onError = onError;
    this.onLoading = onLoading;
  }

  upload() {
    return this.loader.file.then((file) =>
      new Promise((resolve, reject) => {
        this._doUpload(file, resolve, reject);
      }),
    );
  }

  _doUpload(file, resolve, reject) {
    try {
      // Clear any previous error
      this.onError("");

      // Proceed directly with upload without size or aspect ratio restrictions
      this._initRequest();
      this._initListeners(resolve, reject);
      this.onLoading(true);
      this._sendRequest(file);

    } catch (error) {
      console.error("❌ Upload error:", error);
      this.onError(error);
      this.onLoading(false);
      reject(error);
    }
  }

  _initRequest() {
    const xhr = (this.xhr = new XMLHttpRequest());
    const baseUrl = Config.REACT_APP_API_URL || "http://localhost:8081/api/";
    const uploadUrl = baseUrl.endsWith("/") ? `${baseUrl}upload-image` : `${baseUrl}/upload-image`;
    xhr.open("POST", uploadUrl, true);
    xhr.responseType = "json";
  }

  _initListeners(resolve, reject) {
    const xhr = this.xhr;
    const loader = this.loader;

    xhr.addEventListener("error", () => {
      this.onLoading(false);
      const msg = "Upload failed. Please try again.";
      console.error("❌", msg);
      this.onError(msg);
      reject(msg);
    });

    xhr.addEventListener("abort", () => {
      this.onLoading(false);
      reject();
    });

    xhr.addEventListener("load", () => {
      this.onLoading(false);
      const response = xhr.response;
      if (!response || xhr.status !== 200) {
        const msg = response?.message || `Upload failed with status ${xhr.status}`;
        console.error("❌", msg);
        this.onError(msg);
        return reject(msg);
      }

      if (response.response?.images?.length > 0) {
        resolve({ default: response.response.images[0] });
      } else {
        const msg = "Invalid API response. No image URL received.";
        console.error("❌", msg);
        this.onError(msg);
        reject(msg);
      }
    });

    if (xhr.upload) {
      xhr.upload.addEventListener("progress", (evt) => {
        if (evt.lengthComputable) {
          loader.uploadTotal = evt.total;
          loader.uploaded = evt.loaded;
        }
      });
    }
  }

  _sendRequest(file) {
    const data = new FormData();
    data.append("images", file);
    this.xhr.send(data);
  }

  abort() {
    if (this.xhr) {
      this.xhr.abort();
    }
  }
}

function uploadAdapterPlugin(editor, onError, onLoading) {
  const fileRepository = editor.plugins.get("FileRepository");
  if (fileRepository) {
    fileRepository.createUploadAdapter = (loader) => {
      return new UploadAdapter(loader, onError, onLoading);
    };
  }
}

/** Persist blockquote italic in saved HTML */
function blockquoteItalicDataDowncast(editor) {
  editor.conversion.for("dataDowncast").elementToElement({
    model: "blockQuote",
    view: (modelElement, { writer }) =>
      writer.createContainerElement("blockquote", {
        style: "font-style: italic",
      }),
    converterPriority: "high",
  });
}

/**
 * SEO blog CKEditor wrapper
 */
const CKEditorComponent = forwardRef(({
  content,
  onChange,
}, ref) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const editorRef = useRef(null);
  const initialContentRef = useRef(content ?? "");

  useImperativeHandle(ref, () => ({
    getData: () => serializeEditorHtml(editorRef.current?.getData() ?? ""),
    getEditor: () => editorRef.current,
    clearError: () => setError(""),
  }));

  const syncContent = (editor) => {
    const html = editor.getData();
    onChange(html);
    return html;
  };

  const handleUploadError = (errorMsg) => {
    setError(errorMsg);
    setLoading(false);
  };

  const handleUploadLoading = (isLoading) => {
    setLoading(isLoading);
  };

  return (
    <div>
      <CKEditor
        editor={ClassicEditor}
        config={editorConfig}
        onReady={(editor) => {
          editorRef.current = editor;
          blockquoteItalicDataDowncast(editor);
          editor.setData(initialContentRef.current || "");

          const fileRepository = editor.plugins.get("FileRepository");
          if (fileRepository) {
            fileRepository.createUploadAdapter = (loader) => {
              return new UploadAdapter(
                loader,
                handleUploadError,
                handleUploadLoading
              );
            };
          }
        }}
        onChange={(event, editor) => {
          syncContent(editor);
          if (error) {
            setError("");
          }
        }}
        onBlur={(event, editor) => {
          syncContent(editor);
        }}
        onError={(error) => {
          console.error("❌ CKEditor error:", error);
          setError("Editor error occurred. Please try again.");
        }}
      />

      {loading && (
        <div className="mt-2 d-flex align-items-center">
          <Spinner animation="border" size="sm" className="me-2" />
          <span className="text-muted">Uploading image...</span>
        </div>
      )}

      {error && (
        <div className="mt-2 p-3 border border-danger rounded bg-danger bg-opacity-10">
          <div className="text-danger">
            <strong>⚠️ Image Upload Error</strong>
            <br />
            <span>{error}</span>
            <br />
            <button
              className="btn btn-link btn-sm text-danger p-0 mt-1"
              onClick={() => setError("")}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

CKEditorComponent.displayName = "CKEditorComponent";

export default CKEditorComponent;