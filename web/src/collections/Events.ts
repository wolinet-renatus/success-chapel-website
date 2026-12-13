import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    group: 'Church Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', 'branch', 'isFeatured'],
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
      index: true,
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    {
      name: 'endDate',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    {
      name: 'branch',
      type: 'relationship',
      relationTo: 'church-branches',
    },
    {
      name: 'locationText',
      type: 'text',
      localized: true,
      admin: { placeholder: 'e.g. Success Chapel Main Sanctuary, Nzinje Zuzu' },
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'registrationUrl',
      type: 'text',
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show on Homepage Events Strip',
      admin: { position: 'sidebar' },
    },
  ],
}
