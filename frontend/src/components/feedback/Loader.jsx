import { LoaderCircle } from "lucide-react";
export default function Loader({ label = "Loading…" }) {
  return (
    <div role="status" className="au-loader">
      <LoaderCircle size={23} className="au-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
