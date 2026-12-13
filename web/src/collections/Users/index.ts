import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { isAdmin } from '../../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: isAdmin,
    delete: isAdmin,
    read: authenticated,
    update: ({ req: { user }, id }) => {
      if (!user) return false
      if ((user as { role?: string }).role === 'admin') return true
      return user.id === id
    },
  },
  admin: {
    defaultColumns: ['name', 'email', 'role', 'phone'],
    useAsTitle: 'name',
    description: 'Manage Success Chapel staff accounts and role-based access permissions.',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 600_000, // 10-minute lockout after 5 failed attempts (ToR Sec. 5)
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: 'Full Name',
          admin: {
            width: '40%',
            placeholder: 'e.g. Rev. Dr. Sako Mayrick',
          },
        },
        {
          name: 'phone',
          type: 'text',
          label: 'Phone / WhatsApp',
          admin: {
            width: '30%',
            placeholder: '+255 7XX XXX XXX',
          },
        },
        {
          name: 'role',
          type: 'select',
          required: true,
          defaultValue: 'author',
          saveToJWT: true,
          label: 'Access Role',
          options: [
            { label: 'Administrator', value: 'admin' },
            { label: 'Editor', value: 'editor' },
            { label: 'Author', value: 'author' },
          ],
          access: {
            update: ({ req: { user } }) => (user as { role?: string } | null)?.role === 'admin',
          },
          admin: {
            width: '30%',
          },
        },
      ],
    },
  ],
  timestamps: true,
}
