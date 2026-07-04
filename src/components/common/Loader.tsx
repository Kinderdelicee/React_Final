export function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" />
      <p>Loading data...</p>
    </div>
  );
}
