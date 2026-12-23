import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  useEffect(() => {
    document.title = 'Page not found'
  }, [])

  return (
    <div className="shell min-h-[60vh] py-24">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-soft">This address does not match any page on the site.</p>
      <Link to="/" className="btn mt-8 bg-black text-white hover:bg-orange hover:text-black">
        Go to the home page
      </Link>
    </div>
  )
}

export default NotFound
