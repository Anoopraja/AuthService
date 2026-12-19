export default function Divider({ label }) {
  return label ? (
    <div className="au-divider-label">
      <span>{label}</span>
    </div>
  ) : (
    <hr className="au-divider" />
  );
}
