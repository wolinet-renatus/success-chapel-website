import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const Ministries: CollectionConfig = {
  slug: 'ministries',
  admin: {
    group: 'Media & Ministry',
    useAsTitle: 'name',
    defaultColumns: ['name', 'leaderName', 'sortOrder'],
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      localized: true,
      admin: { placeholder: 'e.g. Adults, Youth, Children, Women, Men' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'shortSummary',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
    },
    {
      name: 'leaderName',
      type: 'text',
    },
    {
      name: 'meetingSchedule',
      type: 'text',
      localized: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
  ],
}
