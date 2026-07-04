import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section className="page page--hero">
      <div className="hero">
        <p className="eyebrow">Functional React / TypeScript / SCSS</p>
        <h1>Clean university project scaffold with routing, theme control, and API integration.</h1>
        <p className="hero__copy">
          This structure keeps the app maintainable with strict typing, reusable UI primitives, and storage-backed theme and favorites.
        </p>
        <div className="hero__actions">
          <Link className="button" to="/explore">
            Explore API data
          </Link>
          <Link className="button button--secondary" to="/favorites">
            View favorites
          </Link>
        </div>
      </div>
    </section>
  );
}
