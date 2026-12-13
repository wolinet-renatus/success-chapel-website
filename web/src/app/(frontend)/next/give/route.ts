import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'

const ALLOWED_CHANNELS = ['mpesa', 'mixx_by_yas', 'airtel_money', 'card', 'bank'] as const
const ALLOWED_FUNDS = ['tithe', 'offering', 'missions', 'building', 'thanksgiving'] as const

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { amount, currency, channel, frequency, fund, donorName, donorPhone, donorEmail } =
      body ?? {}

    const numericAmount = Number(amount)
    if (!Number.isFinite(numericAmount) || numericAmount < 1000) {
      return NextResponse.json(
        { error: 'Please enter a valid giving amount (minimum TZS 1,000).' },
        { status: 400 },
      )
    }

    if (!ALLOWED_CHANNELS.includes(channel)) {
      return NextResponse.json({ error: 'Unsupported payment channel.' }, { status: 400 })
    }

    const safeFund = ALLOWED_FUNDS.includes(fund) ? fund : 'offering'
    const reference = `SCC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`

    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'giving-records',
      data: {
        reference,
        provider: channel === 'bank' ? 'bank_transfer' : 'selcom',
        channel,
        amount: numericAmount,
        currency: currency === 'USD' ? 'USD' : 'TZS',
        frequency: frequency === 'monthly' ? 'monthly' : 'one_time',
        fund: safeFund,
        donorName: typeof donorName === 'string' ? donorName.trim().slice(0, 120) : '',
        donorPhone: typeof donorPhone === 'string' ? donorPhone.trim().slice(0, 40) : '',
        donorEmail: typeof donorEmail === 'string' ? donorEmail.trim().slice(0, 120) : '',
        status: 'pending',
      },
    })

    return NextResponse.json(
      {
        ok: true,
        reference,
        message:
          'Giving pledge recorded. Live mobile-money / card redirect activates once your Selcom/Pesapal/ClickPesa merchant credentials are configured in .env.',
      },
      { status: 201 },
    )
  } catch (err) {
    console.error('[give POST]', err)
    return NextResponse.json({ error: 'Unable to process giving request right now.' }, { status: 500 })
  }
}
