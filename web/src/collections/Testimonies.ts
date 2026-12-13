import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const Testimonies: CollectionConfig = {
  slug: 'testimonies',
  admin: {
    group: 'Community & Giving',
    useAsTitle: 'title',
    defaultColumns: ['title', 'authorName', 'moderationStatus', 'createdAt'],
  },
  access: {
    create: anyone,
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        moderationStatus: {
          equals: 'approved',
        },
      }
    },
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'authorName',
      type: 'text',
      required: true,
    },
    {
      name: 'contactEmail',
      type: 'email',
      access: {
        read: ({ req: { user } }) => Boolean(user),
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'story',
      type: 'textarea',
      required: true,
      localized: true,
    },
    {
      name: 'moderationStatus',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending Review', value: 'pending' },
        { label: 'Approved (Published)', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
  timestamps: true,
}
