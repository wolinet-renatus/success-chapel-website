import GalleryViewer from './GalleryViewer'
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
    pagination: false,
    select: {
      url: true,
      alt: true,
      filename: true,
      mimeType: true,
      sizes: { medium: { url: true } },
    },
    where: {
      or: [{ showToGallery: { equals: true } }, ...(ids.length ? [{ id: { in: ids } }] : [])],
      mimeType: { like: 'image/' },
    },
  })
  const images = photos.docs.flatMap((photo) =>
    photo.url && photo.mimeType?.startsWith('image/')
      ? [
          {
            src: photo.url,
            thumbnail: photo.sizes?.medium?.url || photo.url,
            alt: photo.alt || photo.filename || (sw ? 'Picha' : 'Photo'),
          },
        ]
      : [],
  )
  const limit = 24
  const pages = Math.ceil(images.length / limit)
  const current = Number.isSafeInteger(page) && page > 0 && page <= pages ? page : 1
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
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight">
            {sw ? 'Picha za Matukio' : 'Events Gallery'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
            {sw
              ? 'Tazama picha halisi za ibada, ubatizo, maombi na ushirika katika Success Chapel — Nzinje Zuzu, Dodoma.'
              : 'Moments from worship services, baptisms, prayer, and fellowship at Success Chapel — Nzinje Zuzu, Dodoma.'}
          </p>
        </div>
      </section>
      <div className="container mx-auto mt-10 text-[#0B5190]">
        {!images.length && <p>{sw ? 'Hakuna picha kwa sasa.' : 'No photos to show yet.'}</p>}
        <GalleryViewer images={images} sw={sw} start={(current - 1) * limit} limit={limit} />
        <nav className="mt-8 flex justify-center gap-8 font-semibold">
          {current > 1 && <Link href={href(current - 1)}>← {sw ? 'Nyuma' : 'Previous'}</Link>}
          {current < pages && <Link href={href(current + 1)}>{sw ? 'Mbele' : 'Next'} →</Link>}
        </nav>
      </div>
    </main>
  )
}
