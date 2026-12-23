import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; page?: string }>
}) {
  const params = await searchParams
  const sw = params.lang === 'sw'
  const page = Number(params.page)
  const payload = await getPayload({ config })
  const entries = await payload.find({
    collection: 'events-gallery',
    depth: 0,
    pagination: false,
    select: { image: true },
  })
  const ids = entries.docs.map(({ image }) => (typeof image === 'number' ? image : image.id))
  const photos = await payload.find({
    collection: 'media',
    depth: 0,
    sort: '-id',
    limit: 24,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    where: {
      or: [{ showToGallery: { equals: true } }, ...(ids.length ? [{ id: { in: ids } }] : [])],
      mimeType: { like: 'image/' },
    },
  })
  const href = (n: number) => `?page=${n}${sw ? '&lang=sw' : ''}`
  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <section className="bg-[#0B5190] py-14 text-white">
        <div className="container mx-auto space-y-4">
          <Link
            className="text-sm font-semibold text-[#F7E31D] hover:underline"
            href={sw ? '/events?lang=sw' : '/events'}
          >
            ← {sw ? 'Kalenda ya Matukio' : 'Events Calendar'}
          </Link>
          <h1 className="text-3xl font-extrabold sm:text-5xl">
            {sw ? 'Picha za Matukio' : 'Events Gallery'}
          </h1>
        </div>
      </section>
      <div className="container mx-auto mt-10 text-[#0B5190]">
        {!photos.docs.length && <p>{sw ? 'Hakuna picha kwa sasa.' : 'No photos to show yet.'}</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.docs.map(
            (photo) =>
              photo.url &&
              photo.mimeType?.startsWith('image/') && (
                <a
                  key={photo.id}
                  href={photo.url}
                  className="group overflow-hidden rounded-xl bg-white shadow-sm"
                >
                  <img
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
                    src={photo.sizes?.medium?.url || photo.url}
                    alt={photo.alt || photo.filename || (sw ? 'Picha' : 'Photo')}
                  />
                </a>
              ),
          )}
        </div>
        <nav className="mt-8 flex justify-center gap-8 font-semibold">
          {photos.prevPage && (
            <Link href={href(photos.prevPage)}>← {sw ? 'Nyuma' : 'Previous'}</Link>
          )}
          {photos.nextPage && <Link href={href(photos.nextPage)}>{sw ? 'Mbele' : 'Next'} →</Link>}
        </nav>
      </div>
    </main>
  )
}
