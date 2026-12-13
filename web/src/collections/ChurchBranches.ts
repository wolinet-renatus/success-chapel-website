import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const ChurchBranches: CollectionConfig = {
  slug: 'church-branches',
  admin: {
    group: 'Church Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'city', 'status'],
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
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      options: [
        { label: 'Headquarters', value: 'headquarters' },
        { label: 'Active Branch', value: 'active' },
        { label: 'Planned (2027 Expansion)', value: 'planned' },
      ],
    },
    {
      name: 'city',
      type: 'text',
      required: true,
    },
    {
      name: 'address',
      type: 'textarea',
      required: true,
      localized: true,
    },
    {
      name: 'googleMapsUrl',
      type: 'text',
      label: 'Google Maps Link',
    },
    {
      name: 'googleMapsEmbedUrl',
      type: 'text',
      label: 'Google Maps Embed URL',
    },
    {
      name: 'serviceTimes',
      type: 'array',
      fields: [
        {
          name: 'day',
          type: 'select',
          required: true,
          options: [
            { label: 'Sunday', value: 'sunday' },
            { label: 'Wednesday', value: 'wednesday' },
            { label: 'Friday', value: 'friday' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'time',
          type: 'text',
          required: true,
          admin: { placeholder: 'e.g. 08:00 AM - 11:30 AM' },
        },
        {
          name: 'label',
          type: 'text',
          localized: true,
          admin: { placeholder: 'e.g. Sunday Celebration Service' },
        },
      ],
    },
    {
      name: 'campusPastor',
      type: 'text',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'whatsapp',
      type: 'text',
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
