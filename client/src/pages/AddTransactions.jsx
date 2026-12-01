import { useState } from "react";
import { Link } from "react-router-dom";
import PdfImport from "../components/PdfImport";
import ProcessingCard from "../components/ProcessingCard";
import ReviewTable from "../components/ReviewTable";
import ManualForm from "../components/ManualForm";
import { processStatement, confirmImport } from "../api/importApi";

export default function AddTransactions() {
  const [stage, setStage] = useState("idle");
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [rows, setRows] = useState([]);
  const [check, setCheck] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const startImport = async (f) => {
    setFile(f);
    setProgress(0);
    setError("");
    setStage("processing");
    try {
      const data = await processStatement(f, setProgress);
      setRows(data.rows);
      setCheck(data.check);
      setStage("review");
    } catch (e) {
      setError(e.message);
      setStage("idle");
    }
  };

  const reset = () => {
    setStage("idle");
    setFile(null);
    setRows([]);
    setCheck(null);
    setError("");
  };

  const confirm = async () => {
    setSaving(true);
    try {
      setResult(await confirmImport(rows));
      setStage("done");
    } catch (e) {
      setError("Could not save. Is the server running?");
    }
    setSaving(false);
  };

  const changeCategory = (id, category) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, category } : r)));
  const removeRow = (id) => setRows((rs) => rs.filter((r) => r.id !== id));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Add transactions</h1>
          <p className="page-sub">Import a statement PDF, or add one expense by hand.</p>
        </div>
      </div>

      <div className="row add-row">
        <section className="card import-col">
          <h2 className="card-title">Import a statement</h2>

          {stage === "idle" && (
            <>
              <PdfImport onFile={startImport} />
              {error && <p className="error-text">{error}</p>}
            </>
          )}
          {stage === "processing" && <ProcessingCard fileName={file?.name} progress={progress} />}
          {stage === "review" && (
            <>
              <ReviewTable rows={rows} check={check} saving={saving} onCategory={changeCategory} onRemove={removeRow} onConfirm={confirm} onCancel={reset} />
              {error && <p className="error-text">{error}</p>}
            </>
          )}
          {stage === "done" && (
            <div className="done">
              <div className="done-check" aria-hidden="true">
                ✓
              </div>
              <h3 className="processing-title">{result.inserted} transactions imported</h3>
              <p className="processing-sub">{result.skipped > 0 ? `${result.skipped} were already added. ` : ""}Your dashboard is updated.</p>
              <div className="actions center">
                <button type="button" className="btn-secondary" onClick={reset}>
                  Import another
                </button>
                <Link to="/" className="btn-primary">
                  View dashboard
                </Link>
              </div>
            </div>
          )}
        </section>

        <section className="card manual-col">
          <h2 className="card-title">Add manually</h2>
          <ManualForm />
        </section>
      </div>
    </div>
  );
}
