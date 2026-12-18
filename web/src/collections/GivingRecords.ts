import type { CollectionConfig } from 'payload'

import { isAdmin } from '../access/roles'

export const GivingRecords: CollectionConfig = {
  slug: 'giving-records',
  admin: {
    group: 'Community & Giving',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'donorName', 'amount', 'currency', 'channel', 'status', 'createdAt'],
    description:
      'Confidential giving ledger and payment reconciliation records (M-Pesa, Mixx by Yas, Airtel Money, Card & Bank Transfer).',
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
    // Sidebar Controls
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      label: 'Payment Status',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Completed', value: 'completed' },
        { label: 'Failed', value: 'failed' },
        { label: 'Refunded', value: 'refunded' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Updated automatically by payment gateway webhook or manually during bank reconciliation.',
      },
    },
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Transaction Reference',
      admin: {
        position: 'sidebar',
        placeholder: 'e.g. SCC-2026-0001',
        description: 'Unique gateway or bank transfer reference.',
      },
    },

    // Main Tabbed Financial Record
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Transaction & Donor',
          description: 'Amount, payment channel, fund designation, and donor contact details.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'amount',
                  type: 'number',
                  required: false,
                  defaultValue: 0,
                  min: 0,
                  label: 'Gift Amount (Optional for Message Inquiry)',
                  admin: {
                    width: '65%',
                    placeholder: 'e.g. 50000',
                  },
                },
                {
                  name: 'currency',
                  type: 'select',
                  required: true,
                  defaultValue: 'TZS',
                  label: 'Currency',
                  options: [
                    { label: 'TZS (Tanzanian Shilling)', value: 'TZS' },
                    { label: 'USD (US Dollar)', value: 'USD' },
                  ],
                  admin: { width: '35%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'provider',
                  type: 'select',
                  required: true,
                  label: 'Payment Gateway / Provider',
                  options: [
                    { label: 'Message-Based Inquiry', value: 'message_inquiry' },
                    { label: 'Bank Transfer', value: 'bank_transfer' },
                    { label: 'Selcom', value: 'selcom' },
                    { label: 'Pesapal', value: 'pesapal' },
                    { label: 'ClickPesa', value: 'clickpesa' },
                    { label: 'AzamPay', value: 'azampay' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'channel',
                  type: 'select',
                  required: true,
                  label: 'Payment Channel',
                  options: [
                    { label: 'Direct Message Form', value: 'message' },
                    { label: 'WhatsApp Guidance', value: 'whatsapp' },
                    { label: 'Bank Transfer', value: 'bank' },
                    { label: 'M-Pesa (Vodacom)', value: 'mpesa' },
                    { label: 'Mixx by Yas (Tigo Pesa)', value: 'mixx_by_yas' },
                    { label: 'Airtel Money', value: 'airtel_money' },
                    { label: 'Visa / Mastercard', value: 'card' },
                  ],
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'fund',
                  type: 'select',
                  defaultValue: 'tithe',
                  label: 'Fund Designation',
                  options: [
                    { label: 'Tithe', value: 'tithe' },
                    { label: 'Offering', value: 'offering' },
                    { label: 'Missions & Outreach', value: 'missions' },
                    { label: 'Building Fund', value: 'building' },
                    { label: 'Success Bible Institute (Train a Pastor)', value: 'bible_school' },
                    { label: 'Thanksgiving', value: 'thanksgiving' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'frequency',
                  type: 'select',
                  defaultValue: 'one_time',
                  label: 'Giving Frequency',
                  options: [
                    { label: 'One-Time Gift', value: 'one_time' },
                    { label: 'Monthly Recurring', value: 'monthly' },
                  ],
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'donorName',
                  type: 'text',
                  label: 'Donor Full Name',
                  admin: { width: '50%', placeholder: 'e.g. Baraka Mushi' },
                },
                {
                  name: 'donorPhone',
                  type: 'text',
                  label: 'Mobile Money / Phone',
                  admin: { width: '50%', placeholder: '+255 7XX XXX XXX' },
                },
              ],
            },
            {
              name: 'donorEmail',
              type: 'email',
              label: 'Receipt Email (Optional)',
              admin: { placeholder: 'donor@example.com' },
            },
            {
              name: 'donorMessage',
              type: 'textarea',
              label: 'Donor Message / Guidance Request',
            },
          ],
        },
        {
          label: 'Audit & Webhook',
          description: 'Read-only raw gateway payload stored for financial reconciliation.',
          fields: [
            {
              name: 'rawWebhookPayload',
              type: 'json',
              label: 'Raw Gateway Webhook Payload',
              admin: {
                readOnly: true,
                description: 'Automatically populated when a live payment gateway webhook confirms this record.',
              },
            },
          ],
        },
      ],
    },
  ],
  timestamps: true,
}
