import { useState } from "react";

import { API_URL, MAX_UPLOAD_BYTES } from "@/lib/constants";

export function useDocumentUpload() {
  const [sessionId, setSessionId] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  async function uploadFile(file) {
    setUploadError(null);

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setUploadError("Only PDF files are supported.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("File is too large. The limit is 10 MB.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setUploadError(data.detail || "Upload failed. Please try again.");
        return;
      }

      setSessionId(data.session_id);
      setUploadedFileName(data.filename);
    } catch (err) {
      console.error(err);
      setUploadError("Couldn't reach the server. Please try again in a moment.");
    } finally {
      setUploading(false);
    }
  }

  function clearDocument() {
    setSessionId(null);
    setUploadedFileName(null);
  }

  // The uploaded document's session expired or the backend restarted
  function expireDocument(detail) {
    clearDocument();
    setUploadError(detail || "Your uploaded document has expired. Please upload it again.");
  }

  function dismissUploadError() {
    setUploadError(null);
  }

  return {
    sessionId,
    uploadedFileName,
    uploading,
    uploadError,
    uploadFile,
    clearDocument,
    expireDocument,
    dismissUploadError,
  };
}
