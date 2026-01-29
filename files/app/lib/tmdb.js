import axios from 'axios'

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

if (!API_KEY) {
  // This will surface in server logs / render time so developer can fix env
  console.warn('Missing NEXT_PUBLIC_TMDB_API_KEY in environment')
}

const tmdb = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  params: {
    api_key: API_KEY,
    language: 'en-US'
  }
})

export async function getPopularMovies(page = 1) {
  try {
    const res = await tmdb.get('/movie/popular', { params: { page } })
    return res.data
  } catch (err) {
    console.error('getPopularMovies error', err?.response?.data || err.message)
    throw new Error('Failed to fetch popular movies')
  }
}

export async function getMovieDetails(id) {
  if (!id) throw new Error('Movie id is required')
  try {
    const res = await tmdb.get(`/movie/${id}`)
    return res.data
  } catch (err) {
    console.error('getMovieDetails error', err?.response?.data || err.message)
    if (err.response?.status === 404) {
      const e = new Error('Movie not found')
      e.notFound = true
      throw e
    }
    throw new Error('Failed to fetch movie details')
  }
}