import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found 🗺️</h1>

      <p>Oops, we couldn't find that page.</p>

      {/* Link back to the homepage */}
      <Link to="/" className="not-found-link">
        Go back home
      </Link>
    </div>
  )
}

export default NotFound