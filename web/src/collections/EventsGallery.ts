import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'

export const EventsGallery: CollectionConfig = {
  slug: 'events-gallery',
  labels: { singular: 'Gallery Photo', plural: 'Events Gallery' },
  admin: {
    group: 'Church Content',
    defaultColumns: ['image', 'createdAt'],
    description:
      'Upload or choose a photo to publish it here. The public gallery also includes images marked Add to Gallery in Media.',
  },
  access: { read: anyone, create: isStaff, update: isEditorOrAdmin, delete: isAdmin },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      unique: true,
      filterOptions: { mimeType: { like: 'image/' } },
    },
  ],
}
