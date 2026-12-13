import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'
import { autoSlug } from '../hooks/autoSlug'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    group: 'Church Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', 'branch', 'isFeatured', 'updatedAt'],
    description:
      'Create and schedule church services, conferences, and outreach events shown in the homepage slider and /events calendar.',
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    // Sidebar Metadata
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: true,
      label: 'Feature in Homepage Events Slider',
      admin: {
        position: 'sidebar',
        description: 'Uncheck to show only on the full /events calendar.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [autoSlug('title')],
      },
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from Event Title if left blank.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Event Cover Photo',
      admin: {
        position: 'sidebar',
        description: 'Landscape 16:9 photo for the event card.',
      },
    },

    // Main Form
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: 'Event Title',
      admin: {
        placeholder: 'e.g. Sunday Celebration & Anointing Service',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          type: 'date',
          required: true,
          index: true,
          label: 'Start Date & Time (EAT)',
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayAndTime' },
          },
        },
        {
          name: 'endDate',
          type: 'date',
          label: 'End Date & Time (Optional)',
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayAndTime' },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'branch',
          type: 'relationship',
          relationTo: 'church-branches',
          label: 'Host Campus / Branch',
          admin: { width: '45%' },
        },
        {
          name: 'locationText',
          type: 'text',
          localized: true,
          label: 'Venue / Hall Details',
          admin: {
            width: '55%',
            placeholder: 'e.g. Success Chapel Main Sanctuary, Nzinje Zuzu',
          },
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
      label: 'Event Details & Programme',
    },
    {
      name: 'registrationUrl',
      type: 'text',
      label: 'Optional Registration / RSVP Link',
      admin: {
        placeholder: 'https://...',
        description: 'Leave blank if no advance registration is required.',
      },
    },
  ],
}
