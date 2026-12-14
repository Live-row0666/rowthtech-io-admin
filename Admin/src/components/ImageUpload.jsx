/**
 * ImageUpload
 * Reusable file-input that shows a preview of the selected or existing image.
 * File input height matches other form controls (no size="sm").
 *
 * Props:
 *   label        – field label string
 *   name         – form field name (used as the key in the FormData)
 *   value        – current File object or existing URL string (for edit mode)
 *   onChange     – (name, fileOrNull) => void
 *   required     – bool
 *   error        – error message string
 *   accept       – MIME string, defaults to "image/*"
 *   previewHeight – px height of the preview thumbnail, default 80
 */
import { useRef } from "react";
import { Form, Badge } from "react-bootstrap";

const ImageUpload = ({
  label,
  name,
  value,
  onChange,
  required = false,
  error,
  accept = "image/*",
  previewHeight = 80,
}) => {
  const inputRef = useRef(null);

  const previewSrc =
    value instanceof File
      ? URL.createObjectURL(value)
      : typeof value === "string" && value
      ? value
      : null;

  const handleChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (file && !file.type.startsWith("image/")) {
      onChange(name, null);
      return;
    }
    onChange(name, file);
  };

  const handleRemove = () => {
    if (inputRef.current) inputRef.current.value = "";
    onChange(name, null);
  };

  return (
    <Form.Group className="mb-3">
      {label && (
        <Form.Label>
          {label}
          {required && <sup className="text-danger ms-1">*</sup>}
        </Form.Label>
      )}

      <div className="d-flex align-items-center gap-2 flex-wrap">
        {/* Preview thumbnail */}
        {previewSrc && (
          <div className="position-relative flex-shrink-0" style={{ display: "inline-block" }}>
            <img
              src={previewSrc}
              alt="preview"
              style={{
                height: previewHeight,
                maxWidth: 140,
                objectFit: "cover",
                borderRadius: 4,
                border: "1px solid #dee2e6",
              }}
            />
            <button
              type="button"
              onClick={handleRemove}
              style={{
                position: "absolute",
                top: 2,
                right: 2,
                background: "rgba(0,0,0,0.55)",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: 20,
                height: 20,
                fontSize: 11,
                lineHeight: "18px",
                textAlign: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >✕</button>
          </div>
        )}

        {/* File input — no size="sm" so height matches other form controls */}
        <div className="flex-grow-1">
          <Form.Control
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleChange}
            isInvalid={!!error}
          />
          {value instanceof File && (
            <Badge bg="light" text="dark" className="mt-1 small d-block" style={{ wordBreak: "break-all" }}>
              {value.name}
            </Badge>
          )}
          {error && (
            <div className="invalid-feedback d-block">{error}</div>
          )}
        </div>
      </div>
    </Form.Group>
  );
};

export default ImageUpload;
