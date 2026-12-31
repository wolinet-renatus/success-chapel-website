import type { CollectionConfig } from 'payload'

import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const PageViews: CollectionConfig = {
  slug: 'page-views',
  admin: {
    group: 'Church Settings',
    useAsTitle: 'path',
    defaultColumns: ['path', 'locale', 'device', 'referrer', 'visitedAt'],
    description:
      'Privacy-friendly website visitor analytics. Raw IP addresses are never stored; daily-salted hashes count unique visitors.',
  },
  access: {
    read: isEditorOrAdmin,
    create: () => false, // Created exclusively via /api/analytics/track using Local API
    update: () => false,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'path',
      type: 'text',
      required: true,
      index: true,
      label: 'Page Path',
    },
    {
      name: 'locale',
      type: 'select',
      defaultValue: 'en',
      options: [
        { label: 'English', value: 'en' },
        { label: 'Kiswahili', value: 'sw' },
      ],
      label: 'Language',
    },
    {
      name: 'device',
      type: 'select',
      defaultValue: 'mobile',
      options: [
        { label: 'Mobile', value: 'mobile' },
        { label: 'Desktop', value: 'desktop' },
        { label: 'Tablet', value: 'tablet' },
      ],
      label: 'Device Type',
    },
    {
      name: 'referrer',
      type: 'text',
      label: 'Referrer Domain',
    },
    {
      name: 'sessionHash',
      type: 'text',
      index: true,
      label: 'Anonymous Daily Visitor Hash',
      admin: {
        description: 'Daily-salted SHA-256 hash used only to count unique visitors per day.',
      },
    },
    {
      name: 'visitedAt',
      type: 'date',
      required: true,
      index: true,
      defaultValue: () => new Date().toISOString(),
      label: 'Visited At',
    },
  ],
}
