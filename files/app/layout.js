import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'MovieStream',
  description: 'Stream movies with TMDb data and VidSrc player'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="w-full bg-gradient-to-b from-[#071022] to-transparent border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center text-black font-bold">MS</div>
                <div>
                  <h1 className="text-xl font-semibold">MovieStream</h1>
                  <p className="text-xs text-slate-400 -mt-1">Powered by TMDb</p>
                </div>
              </a>
            </Link>

            <nav className="space-x-4 text-sm text-slate-300">
              <Link href="/"><a className="hover:text-white">Home</a></Link>
              {/* Optional: Search link or component can go here */}
              <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300">TMDb</a>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
          {children}
        </main>

        <footer className="w-full mt-auto border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-400">
            <p>
              This product uses the TMDb API but is not endorsed or certified by TMDb.
            </p>
            <p className="mt-2">
              Note: VidSrc is used for embedding streams and may show ads.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}