import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    group: 'Church Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'priority', 'branch', 'publishAt', 'expiresAt'],
    description:
      'Publish church notices and urgent announcements across all branches or a specific campus.',
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    // Sidebar Controls
    {
      name: 'priority',
      type: 'select',
      defaultValue: 'normal',
      label: 'Notice Priority',
      options: [
        { label: 'Normal Notice', value: 'normal' },
        { label: 'Urgent / Homepage Banner', value: 'urgent' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Urgent notices are highlighted prominently for visitors.',
      },
    },
    {
      name: 'branch',
      type: 'relationship',
      relationTo: 'church-branches',
      label: 'Target Campus (Optional)',
      admin: {
        position: 'sidebar',
        description: 'Leave blank to display across all Success Chapel branches.',
      },
    },
    {
      name: 'publishAt',
      type: 'date',
      label: 'Publish Date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    {
      name: 'expiresAt',
      type: 'date',
      label: 'Expiry Date (Auto-hide)',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
      },
    },

    // Main Content
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: 'Announcement Headline',
      admin: {
        placeholder: 'e.g. Fasting & Prayer Week Begins This Monday',
      },
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
      localized: true,
      label: 'Announcement Message',
    },
  ],
}
