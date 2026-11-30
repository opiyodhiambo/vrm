import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

export default function NotFound() {
  return (
    <>
    <SEO title="Page not found | VRM Engineering Solutions Ltd" description="This page does not exist." canonical="/404" noindex />
    <section className="section"><div className="container">
      <h1>Page not found</h1>
      <p className="lead">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn--navy">Back home</Link>
    </div></section>
    </>
  )
}
