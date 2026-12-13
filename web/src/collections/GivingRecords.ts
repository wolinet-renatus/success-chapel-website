import type { CollectionConfig } from 'payload'

import { isAdmin } from '../access/roles'

export const GivingRecords: CollectionConfig = {
  slug: 'giving-records',
  admin: {
    group: 'Community & Giving',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'amount', 'currency', 'channel', 'status', 'createdAt'],
    description: 'Strictly confidential giving and payment reconciliation records (ToR Sec. 11).',
    hidden: ({ user }) => (user as { role?: string } | null)?.role !== 'admin',
  },
  access: {
    // Strictly Admin-only; created/updated via verified server-side gateway webhooks
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'provider',
      type: 'select',
      required: true,
      options: [
        { label: 'Selcom', value: 'selcom' },
        { label: 'Pesapal', value: 'pesapal' },
        { label: 'ClickPesa', value: 'clickpesa' },
        { label: 'AzamPay', value: 'azampay' },
        { label: 'Bank Transfer', value: 'bank_transfer' },
      ],
    },
    {
      name: 'channel',
      type: 'select',
      required: true,
      options: [
        { label: 'M-Pesa', value: 'mpesa' },
        { label: 'Mixx by Yas (Tigo Pesa)', value: 'mixx_by_yas' },
        { label: 'Airtel Money', value: 'airtel_money' },
        { label: 'Visa / Mastercard', value: 'card' },
        { label: 'Bank Transfer', value: 'bank' },
      ],
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'currency',
      type: 'select',
      required: true,
      defaultValue: 'TZS',
      options: [
        { label: 'TZS (Tanzanian Shilling)', value: 'TZS' },
        { label: 'USD (US Dollar)', value: 'USD' },
      ],
    },
    {
      name: 'frequency',
      type: 'select',
      defaultValue: 'one_time',
      options: [
        { label: 'One-Time Gift', value: 'one_time' },
        { label: 'Monthly Recurring', value: 'monthly' },
      ],
    },
    {
      name: 'fund',
      type: 'select',
      defaultValue: 'tithe',
      options: [
        { label: 'Tithe', value: 'tithe' },
        { label: 'Offering', value: 'offering' },
        { label: 'Missions & Outreach', value: 'missions' },
        { label: 'Building Fund', value: 'building' },
        { label: 'Thanksgiving', value: 'thanksgiving' },
      ],
    },
    {
      name: 'donorName',
      type: 'text',
    },
    {
      name: 'donorPhone',
      type: 'text',
    },
    {
      name: 'donorEmail',
      type: 'email',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Completed', value: 'completed' },
        { label: 'Failed', value: 'failed' },
        { label: 'Refunded', value: 'refunded' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'rawWebhookPayload',
      type: 'json',
      admin: {
        readOnly: true,
        description: 'Raw gateway webhook payload for audit & reconciliation.',
      },
    },
  ],
  timestamps: true,
}
