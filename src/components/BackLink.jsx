import { Link } from 'react-router-dom'

function BackLink() {
  return (
    <p>
      <Link to="/" className="back-link">
        Volver
      </Link>
    </p>
  )
}

export default BackLink