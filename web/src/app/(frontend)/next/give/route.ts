import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'

const ALLOWED_CHANNELS = [
  'message',
  'whatsapp',
  'bank',
  'mpesa',
  'mixx_by_yas',
  'airtel_money',
  'card',
] as const
const ALLOWED_FUNDS = [
  'tithe',
  'offering',
  'missions',
  'building',
  'bible_school',
  'thanksgiving',
] as const

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      mode,
      amount,
      currency,
      channel,
      frequency,
      fund,
      donorName,
      donorPhone,
      donorEmail,
      donorMessage,
      website,
    } = body ?? {}

    // Honeypot anti-spam check
    if (website) {
      return NextResponse.json({ ok: true, reference: 'SCC-RECEIVED', message: 'Thank you.' })
    }

    const isMessageInquiry = mode === 'message_inquiry' || channel === 'message' || channel === 'whatsapp'
    const numericAmount = amount !== undefined && amount !== '' && amount !== null ? Number(amount) : 0

    if (!isMessageInquiry) {
      if (!Number.isFinite(numericAmount) || numericAmount < 1000) {
        return NextResponse.json(
          { error: 'Please enter a valid giving amount (minimum TZS 1,000).' },
          { status: 400 },
        )
      }
      if (!ALLOWED_CHANNELS.includes(channel)) {
        return NextResponse.json({ error: 'Unsupported payment channel.' }, { status: 400 })
      }
    } else {
      const cleanName = typeof donorName === 'string' ? donorName.trim() : ''
      const cleanPhone = typeof donorPhone === 'string' ? donorPhone.trim() : ''
      const cleanEmail = typeof donorEmail === 'string' ? donorEmail.trim() : ''
      if (!cleanName) {
        return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 })
      }
      if (!cleanPhone && !cleanEmail) {
        return NextResponse.json(
          { error: 'Please provide a phone/WhatsApp number or email so our team can respond.' },
          { status: 400 },
        )
      }
    }

    const safeFund = ALLOWED_FUNDS.includes(fund) ? fund : 'offering'
    const safeChannel = ALLOWED_CHANNELS.includes(channel) ? channel : 'message'
    const reference = `SCC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`

    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'giving-records',
      data: {
        reference,
        provider: isMessageInquiry
          ? 'message_inquiry'
          : safeChannel === 'bank'
            ? 'bank_transfer'
            : 'selcom',
        channel: safeChannel,
        amount: Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : 0,
        currency: currency === 'USD' ? 'USD' : 'TZS',
        frequency: frequency === 'monthly' ? 'monthly' : 'one_time',
        fund: safeFund,
        donorName: typeof donorName === 'string' ? donorName.trim().slice(0, 120) : '',
        donorPhone: typeof donorPhone === 'string' ? donorPhone.trim().slice(0, 40) : '',
        donorEmail: typeof donorEmail === 'string' ? donorEmail.trim().slice(0, 120) : '',
        donorMessage: typeof donorMessage === 'string' ? donorMessage.trim().slice(0, 2000) : '',
        status: 'pending',
      },
    })

    return NextResponse.json(
      {
        ok: true,
        reference,
        message: isMessageInquiry
          ? 'Thank you. Your giving message has been received by the Success Chapel team, who will guide you personally.'
          : 'Your giving pledge has been recorded. Our finance team will confirm receipt.',
      },
      { status: 201 },
    )
  } catch (err) {
    console.error('[give POST]', err)
    return NextResponse.json(
      { error: 'Unable to process your request right now. Please try again.' },
      { status: 500 },
    )
  }
}
