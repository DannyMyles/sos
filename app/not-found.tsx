import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import Footer from '@/components/ui/Footer'

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main" className="grain flex min-h-[80svh] items-center bg-stone-950 text-white">
        <div className="shell py-32 text-center">
          <p className="eyebrow eyebrow-light eyebrow-center">Error 404</p>
          <h1 className="display display-xl mt-6">
            Off the <span className="text-accent-500">trail</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-white/65">The page you’re looking for doesn’t exist or has moved.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/adventures" className="btn btn-outline-light">
              See adventures <ArrowRight className="arrow" />
            </Link>
          </div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  )
}
