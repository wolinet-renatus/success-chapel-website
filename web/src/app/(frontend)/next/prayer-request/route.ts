import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { fullName, contactInfo, request, isConfidential, website } = body ?? {}

    // Honeypot spam check (bot filled hidden field)
    if (website) {
      return NextResponse.json({ ok: true })
    }

    if (!request || typeof request !== 'string' || request.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please write a short message or prayer request (at least 5 characters).' },
        { status: 400 },
      )
    }

    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'prayer-requests',
      data: {
        fullName:
          typeof fullName === 'string' && fullName.trim()
            ? fullName.trim().slice(0, 120)
            : 'Anonymous',
        contactInfo: typeof contactInfo === 'string' ? contactInfo.trim().slice(0, 160) : '',
        request: request.trim().slice(0, 4000),
        isConfidential: Boolean(isConfidential),
        status: 'new',
      },
    })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    console.error('[prayer-request POST]', err)
    return NextResponse.json({ error: 'Unable to save submission right now.' }, { status: 500 })
  }
}
