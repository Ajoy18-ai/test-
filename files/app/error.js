'use client'
import { useEffect } from 'react'

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="max-w-3xl mx-auto text-center py-20">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-4 text-slate-300">We couldn’t load the page. Try refreshing or come back later.</p>
      <div className="mt-6">
        <button onClick={() => reset()} className="btn bg-accent text-black">Try again</button>
      </div>
    </div>
  )
}