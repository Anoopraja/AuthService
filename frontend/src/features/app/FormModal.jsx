import { useState } from "react";
import { Alert, Button, Input, Modal, Select, Textarea } from "../../components/ui";

export default function FormModal({ title, description, fields = [], initial = {}, submitLabel, danger, onSubmit, onClose }) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit(values);
      onClose();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <Modal open onClose={busy ? undefined : onClose} title={title} description={description}>
      <form onSubmit={submit} className="preview-form">
        {error && <Alert variant="danger">{error}</Alert>}
        {fields.map(({ name, type, ...field }) => {
          const set = (value) => setValues((v) => ({ ...v, [name]: value }));
          if (type === "checkbox")
            return (
              <label key={name} className="app-check">
                <input type="checkbox" checked={!!values[name]} onChange={(e) => set(e.target.checked)} />
                {field.label}
              </label>
            );
          const Field = type === "select" ? Select : type === "textarea" ? Textarea : Input;
          return (
            <Field
              key={name}
              {...field}
              type={type === "select" || type === "textarea" ? undefined : type}
              value={values[name] || ""}
              onChange={(e) => set(e.target.value)}
            />
          );
        })}
        <div className="app-actions">
          <Button variant="secondary" onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant={danger ? "danger" : "primary"} loading={busy}>{submitLabel}</Button>
        </div>
      </form>
    </Modal>
  );
}
