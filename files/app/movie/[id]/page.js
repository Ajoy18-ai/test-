import Link from 'next/link'
import { getMovieDetails } from '../../lib/tmdb'

export default async function MovieDetails({ params }) {
  const { id } = params

  let movie
  try {
    movie = await getMovieDetails(id)
  } catch (err) {
    if (err.notFound) {
      // Let Next show not-found (404)
      const e = new Error('Not Found')
      e.status = 404
      throw e
    }
    throw err
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="card p-4">
            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full rounded-md"
              />
            ) : (
              <div className="w-full h-96 bg-slate-700 rounded-md flex items-center justify-center text-slate-400">No Image</div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-sm text-slate-400 mt-2">{movie.tagline}</p>

          <div className="mt-4 flex items-center space-x-4 text-sm text-slate-300">
            <div>⭐ {movie.vote_average ?? '—'}</div>
            <div>{movie.release_date}</div>
            <div>{movie.runtime ? `${movie.runtime} min` : '—'}</div>
            <div>
              {movie.genres?.map(g => (
                <span key={g.id} className="inline-block bg-slate-800 text-slate-300 px-2 py-1 rounded-md text-xs mr-2">{g.name}</span>
              ))}
            </div>
          </div>

          <div className="mt-6 prose prose-invert max-w-none text-slate-200">
            <h3>Overview</h3>
            <p>{movie.overview}</p>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <Link href={`/watch/${movie.id}`}>
              <a className="btn bg-accent text-black px-5 py-3">Watch Now</a>
            </Link>

            <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noreferrer" className="text-slate-400 underline text-sm">View on TMDb</a>
          </div>
        </div>
      </div>

      {/* Optional similar movies area could be added here */}
    </div>
  )
}