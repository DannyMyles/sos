import type { Metadata } from 'next'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'The crew, the climbs, the rivers and the views: photos from Source of Adventure trips and sessions.',
}

export default function Gallery() {
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Gallery"
          title="Moments from the"
          highlight="trail"
          subtitle="The crew, the climbs, the rivers and the views. A look at life on our adventures."
          image={PHOTOS.rafting}
          focus="center 45%"
        />
        <section className="section bg-stone-950">
          <div className="shell">
            <GalleryGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
