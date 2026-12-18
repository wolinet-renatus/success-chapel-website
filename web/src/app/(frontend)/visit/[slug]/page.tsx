import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ConnectionCardForm } from '@/components/church/ConnectionCardForm'

export const dynamic = 'force-dynamic'

export default async function BranchDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const { slug } = await params
  const sp = await searchParams
  const lang: 'en' | 'sw' = sp?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const [branchRes, settings] = await Promise.all([
    payload.find({
      collection: 'church-branches',
      where: { slug: { equals: slug } },
      locale: lang,
      limit: 1,
      depth: 2,
    }),
    payload.findGlobal({ slug: 'church-settings', locale: lang }),
  ])

  const branch = branchRes.docs[0]
  if (!branch) notFound()

  const cleanWa = branch.whatsapp ? branch.whatsapp.replace(/\D/g, '') : ''

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      <section className="bg-[#0B5190] py-14 text-[#FFFFFF]">
        <div className="container mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/visit?lang=sw' : '/visit'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Matawi Yote' : 'All Campuses & Visit Info'}</span>
          </Link>
          <span className="inline-block rounded-full bg-[#FFFFFF]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F7E31D]">
            {branch.status}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{branch.name}</h1>
          <p className="flex items-start gap-2 text-sm sm:text-base text-[#FFFFFF]/90 max-w-2xl">
            <MapPin className="h-5 w-5 text-[#F7E31D] shrink-0 mt-0.5" />
            <span>{branch.address || branch.city}</span>
          </p>
        </div>
      </section>

      <section className="container mx-auto mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-8 space-y-5 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Mawasiliano & Nyakati za Ibada' : 'Campus Contacts & Worship Days'}
            </h2>
            {branch.campusPastor && (
              <p className="text-sm font-semibold text-[#3086BA]">{branch.campusPastor}</p>
            )}
            <div className="flex flex-wrap gap-4 text-sm text-[#0B5190]">
              {branch.phone && (
                <a
                  href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-bold hover:text-[#3086BA]"
                >
                  <Phone className="h-4 w-4 text-[#ED8D37]" />
                  <span>{branch.phone}</span>
                </a>
              )}
              {branch.email && (
                <a
                  href={`mailto:${branch.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#3086BA] hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  <span>{branch.email}</span>
                </a>
              )}
            </div>

            {branch.serviceTimes && branch.serviceTimes.length > 0 && (
              <ul className="space-y-2 border-t border-[#B8BCC1]/45 pt-4 text-sm text-[#0B5190]/85">
                {branch.serviceTimes.map((st, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#3086BA] shrink-0" />
                    <span className="capitalize font-bold text-[#0B5190]">{st.day}:</span>
                    <span>{st.label || st.time}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {branch.googleMapsUrl && (
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                >
                  <MapPin className="h-4 w-4 text-[#F7E31D]" />
                  <span>{lang === 'sw' ? 'Pata Maelekezo' : 'Get Directions'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {cleanWa && (
                <a
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B5190]/35 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#0B5190]/5 transition"
                >
                  <MessageCircle className="h-4 w-4 text-[#3086BA]" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {branch.googleMapsEmbedUrl && (
            <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 shadow-xs">
              <iframe
                title={branch.name}
                src={branch.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0"
              />
            </div>
          )}

          {settings.visitPage?.whatToExpectBody && (
            <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#B8BCC1]/10 p-6 space-y-2">
              <h3 className="text-lg font-extrabold text-[#0B5190]">
                {settings.visitPage.whatToExpectHeading}
              </h3>
              <p className="text-sm leading-relaxed text-[#0B5190]/85">
                {settings.visitPage.whatToExpectBody}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-[#0B5190] p-6 sm:p-8 text-[#FFFFFF] shadow-lg self-start space-y-4">
          <h2 className="text-xl font-extrabold">
            {lang === 'sw' ? 'Tuarifu Unapopanga Kutembelea' : 'Let Us Know You Are Coming'}
          </h2>
          <ConnectionCardForm lang={lang} defaultSubject={`Visit: ${branch.name}`} />
        </div>
      </section>
    </div>
  )
}
