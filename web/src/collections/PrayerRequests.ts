import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const PrayerRequests: CollectionConfig = {
  slug: 'prayer-requests',
  admin: {
    group: 'Community & Giving',
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'isConfidential', 'status', 'createdAt'],
  },
  access: {
    // Public visitors can submit prayer requests via Turnstile-protected API route
    create: anyone,
    // Confidential requests are strictly restricted to Administrators (ToR A.3 & Sec. 11)
    read: ({ req: { user } }) => {
      const role = (user as { role?: string } | null)?.role
      if (role === 'admin') return true
      if (role === 'editor') {
        return {
          isConfidential: {
            equals: false,
          },
        }
      }
      return false
    },
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      defaultValue: 'Anonymous',
    },
    {
      name: 'contactInfo',
      type: 'text',
      label: 'Phone / WhatsApp / Email (Optional)',
    },
    {
      name: 'request',
      type: 'textarea',
      required: true,
    },
    {
      name: 'isConfidential',
      type: 'checkbox',
      defaultValue: true,
      label: 'Confidential (Pastors / Admins Only)',
      admin: { position: 'sidebar' },
    },
    {
      name: 'branch',
      type: 'relationship',
      relationTo: 'church-branches',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Prayed For', value: 'prayed' },
        { label: 'Archived', value: 'archived' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
  timestamps: true,
}
