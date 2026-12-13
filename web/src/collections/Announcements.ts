import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    group: 'Church Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'priority', 'publishAt', 'expiresAt'],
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
      name: 'body',
      type: 'richText',
      required: true,
      localized: true,
    },
    {
      name: 'priority',
      type: 'select',
      defaultValue: 'normal',
      options: [
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent / Banner', value: 'urgent' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'branch',
      type: 'relationship',
      relationTo: 'church-branches',
      admin: {
        description: 'Leave blank to display across all branches.',
      },
    },
    {
      name: 'publishAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    {
      name: 'expiresAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
  ],
}
