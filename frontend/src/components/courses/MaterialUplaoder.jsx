import { useState } from "react";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { removeMaterial, uploadMaterial } from "../../api/courses";
const MAX_SIZE = 5 * 1024 * 1024;
export default function MaterialUploader({ course, onChange }) {
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function handleChoose(e) {
    const chosen = e.target.files[0];
    setError("");
    if (!chosen) {
      setFile(null);
      return;
    }
    if (chosen.type !== "application/pdf") {
      setFile(null);
      setError("Choose a PDF file");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setFile(null);
      setError("The PDF must be smaller than 5 MB");
      return;
    }
    setFile(chosen);
  }
  async function handleUpload() {
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await uploadMaterial(course.id, form);
      onChange(data.course);
      setFile(null);
      setInputKey(inputKey + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function handleRemove() {
    setBusy(true);
    setError("");
    try {
      const data = await removeMaterial(course.id);
      onChange(data.course);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-slate-700">
        Course PDF: {course.has_material ? "uploaded" : "none yet"}
      </p>
      <Alert>{error}</Alert>
      <input
        key={inputKey}
        type="file"
        accept="application/pdf"
        onChange={handleChoose}
        aria-label={`PDF for ${course.code}`}
        className="w-full text-sm text-slate-600 file:mr-4 file:min-h-11
file:rounded-lg file:border-0 file:bg-brand-600 file:px-4
file:font-semibold file:text-white hover:file:bg-brand-700"
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button onClick={handleUpload} disabled={!file || busy}>
          {busy ? "Working..." : "Upload PDF"}
        </Button>
        {course.has_material && (
          <Button variant="outline" onClick={handleRemove} disabled={busy}>
            Remove PDF
          </Button>
        )}
      </div>
    </div>
  );
}
