import Link from 'next/link'
import { getPopularMovies } from './lib/tmdb'

export default async function HomePage() {
  // Server-side fetch
  let data
  try {
    data = await getPopularMovies(1)
  } catch (err) {
    // Let Next render the error boundary
    throw err
  }

  const movies = data?.results || []

  return (
    <div>
      <section>
        <h2 className="text-2xl font-bold mb-4">Popular Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((m) => (
            <Link key={m.id} href={`/movie/${m.id}`}>
              <a className="card overflow-hidden transform hover:scale-[1.02] transition p-2">
                <div className="relative w-full h-64 mb-3 bg-slate-700 rounded-md overflow-hidden">
                  {m.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
                      alt={m.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{m.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Rating: {m.vote_average ?? '—'}</p>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}