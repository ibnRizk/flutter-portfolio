import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div>
        <p className="eyebrow justify-center">404</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">This screen <span className="serif">isn&apos;t</span> shipped.</h1>
        <Link to="/" className="btn btn-volt mt-10">Back home</Link>
      </div>
    </section>
  )
}
