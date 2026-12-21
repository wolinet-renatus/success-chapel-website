import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'
import { autoSlug } from '../hooks/autoSlug'

export const Ministries: CollectionConfig = {
  slug: 'ministries',
  admin: {
    group: 'Media & Ministry',
    useAsTitle: 'name',
    defaultColumns: ['name', 'leaderName', 'isOperational', 'sortOrder'],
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
      admin: { placeholder: 'e.g. Youth Ministry, Worship & Music' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [autoSlug('name')],
      },
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from Ministry Name if left blank.',
      },
    },
    {
      name: 'isOperational',
      type: 'checkbox',
      defaultValue: true,
      label: 'Operational & Visible on Site',
      admin: { position: 'sidebar' },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
    {
      name: 'customHref',
      type: 'text',
      label: 'Custom Destination Path (Optional)',
      admin: {
        position: 'sidebar',
        description: 'e.g. /bible-school to route directly to a dedicated ministry page.',
      },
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
      type: 'row',
      fields: [
        {
          name: 'leaderName',
          type: 'text',
          admin: { width: '50%' },
        },
        {
          name: 'leaderRole',
          type: 'text',
          localized: true,
          admin: { width: '50%', placeholder: 'e.g. Ministry Coordinator' },
        },
      ],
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
  ],
}
