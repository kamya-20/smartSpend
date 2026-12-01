import { useRef, useState } from "react";

export default function PdfImport({ onFile }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const handle = (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      setError("That's not a PDF. Choose your statement PDF.");
      return;
    }
    setError("");
    onFile(file);
  };

  return (
    <div>
      <div
        className={dragging ? "dropzone dragging" : "dropzone"}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handle(e.dataTransfer.files[0]);
        }}>
        {/* e.dataTransfer dragged data ki information deta hai. .files uski list deta  */}

        <div className="drop-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M7 9l5-5 5 5" />
            <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
        </div>
        <div className="drop-title">Drop your Paytm statement here</div>
        <div className="drop-sub">Text-based PDF only. Your file is read on this computer and isn't stored.</div>
        <button type="button" className="btn-secondary" onClick={() => inputRef.current.click()}>
          Choose PDF
        </button>
        <input ref={inputRef} type="file" accept="application/pdf" hidden onChange={(e) => handle(e.target.files[0])} />
      </div>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
